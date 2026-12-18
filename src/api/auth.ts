function postJson(url: string, body: unknown): Promise<Response> {
  return fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  })
}

export async function getMe():
  Promise<
    | { status: "ok", username: string }
    | { status: "no session" }
    | { status: "api error", message: string }
    | { status: "bad response", code: number, message: string }
    | { status: "fetch error", err: unknown }
  >
{
  try {

    const res = await fetch("/api/auth/me")
    switch (res.status) {
      case 200: {
        const { username } = await res.json()
        if (typeof username !== "string") {
          return { status: "bad response", code: res.status, message: "Returned JSON malformed" }
        }
        return { status: "ok", username }
      }
      case 401:
        return { status: "no session" }
      case 500:
        return { status: "api error", message: await res.text() }
      default:
        return { status: "bad response", code: res.status, message: res.statusText }
    }
  } catch (e) {
    return { status: "fetch error", err: e }
  }
}

export async function postLogin(username: string, password: string):
  Promise<
    | { status: "ok" }
    | { status: "auth failed" }
    | { status: "already logged in" }
    | { status: "api error", message: string }
    | { status: "bad response", code: number, message: string }
    | { status: "fetch error", err: unknown }
  >
{
  try {
    const res = await postJson("/api/auth/login", { username, password })
    switch (res.status) {
      case 200:
        return { status: "ok" }
      case 401:
        return { status: "auth failed" }
      case 403:
        return { status: "already logged in" }
      case 500:
        return { status: "api error", message: await res.text() }
      default:
        return { status: "bad response", code: res.status, message: res.statusText }
    }
  } catch (e) {
    return { status: "fetch error", err: e }
  }
}

export async function postRegister(username: string, password: string):
  Promise<
    | { status: "ok" }
    | { status: "already logged in" }
    | { status: "username taken" }
    | { status: "api error", message: string }
    | { status: "bad response", code: number, message: string }
    | { status: "fetch error", err: unknown }
  >
{
  try {
    const res = await postJson("/api/auth/register", { username, password })
    switch (res.status) {
      case 200:
        return { status: "ok" }
      case 403:
        return { status: "already logged in" }
      // TODO: the worker doesn't send 409 yet. A taken username currently makes
      case 409:
        return { status: "username taken" }
      case 500:
        return { status: "api error", message: await res.text() }
      default:
        return { status: "bad response", code: res.status, message: res.statusText }
    }
  } catch (e) {
    return { status: "fetch error", err: e }
  }
}

export async function postLogout():
  Promise<
    | { status: "ok" }
    | { status: "api error", message: string }
    | { status: "bad response", code: number, message: string }
    | { status: "fetch error", err: unknown }
  >
{
  try {
    const res = await fetch("/api/auth/logout", { method: "POST" })
    switch (res.status) {
      case 200:
        return { status: "ok" }
      case 500:
        return { status: "api error", message: await res.text() }
      default:
        return { status: "bad response", code: res.status, message: res.statusText }
    }
  } catch (e) {
    return { status: "fetch error", err: e }
  }
}
