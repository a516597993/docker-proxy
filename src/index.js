export default {
  async fetch(request) {
    const UPSTREAM = "https://registry-1.docker.io";
    const url = new URL(request.url);
    const newUrl = new URL(url.pathname + url.search, UPSTREAM);

    const newRequest = new Request(newUrl, {
      method: request.method,
      headers: {
        ...request.headers,
        "Host": "registry-1.docker.io",
      },
      body: request.body,
    });

    return fetch(newRequest);
  },
};
