import axios from "axios";

const instance = axios.create({
  baseURL: "https://api.escuelajs.co/api/v1/",
});

instance.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    if (error.response.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      try {
        const refreshToen = localStorage.getItem("refresh");
        const response = await instance.post("auth/refresh-token", {
          refresh: refreshToen,
        });
        const { access_token } = response.data;
        localStorage.setItem("token", access_token);
        instance.defaults.headers.common[
          "Authorization"
        ] = `Bearer ${access_token}`;
        originalRequest.headers["Authorization"] = `Bearer ${access_token}`;
        return instance(originalRequest);
      } catch (error) {
        console.log("error", error);
      }
    }
    return Promise.reject(error);
  }
);

export default instance;
