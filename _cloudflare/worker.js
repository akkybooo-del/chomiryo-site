// 静的な配信は Range（動画を少しずつ返す）に答えないので、動画だけここで区切って返す。
// iPhone の Safari は Range に答えないと動画を流さない。
export default {
  async fetch(request, env) {
    const res = await env.ASSETS.fetch(request);
    if (res.status !== 200) return res;
    const range = request.headers.get("Range");
    const headers = new Headers(res.headers);
    headers.set("Accept-Ranges", "bytes");
    if (!range) return new Response(res.body, { status: 200, headers });

    const m = /^bytes=(\d*)-(\d*)$/.exec(range.trim());
    const buf = await res.arrayBuffer();
    const size = buf.byteLength;
    if (!m || (m[1] === "" && m[2] === "")) return new Response(buf, { status: 200, headers });

    let start;
    let end;
    if (m[1] === "") {
      start = Math.max(size - Number(m[2]), 0);
      end = size - 1;
    } else {
      start = Number(m[1]);
      end = m[2] === "" ? size - 1 : Math.min(Number(m[2]), size - 1);
    }
    if (start > end || start >= size) {
      return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${size}` } });
    }
    headers.set("Content-Range", `bytes ${start}-${end}/${size}`);
    headers.set("Content-Length", String(end - start + 1));
    return new Response(buf.slice(start, end + 1), { status: 206, headers });
  },
};
