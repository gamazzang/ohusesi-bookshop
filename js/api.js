export const BASE_URL = "./data";
export const api = {
  get: (path, params) => {
    const query = new URLSearchParams(params).toString();
    const url = query ? `${path}?${query}` : path;
    return request(url);
  },
  post: (path, data) =>
    request(path, {
      method: "POST",
      body: JSON.stringify(data),
    }),
  patch: (path, data) =>
    request(path, {
      method: "PATCH",
      body: JSON.stringify(data),
    }),
  delete: (path) =>
    request(path, {
      method: "DELETE",
    }),
};

export async function request(path, options = {}) {
  try {
    const settings = {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
    };

    const res = await fetch(`${BASE_URL}/${path}`, settings);
    if (!res.ok) throw new Error(`HTTP 에러 발생!: ${res.status}`);
    return res.status === 204 ? null : await res.json();
  } catch (err) {
    console.error(err.message);
    throw err;
  }
}
