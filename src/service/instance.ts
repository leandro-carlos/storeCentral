import axios from "axios";

const instance = axios.create({
  baseURL: "192.168.1.3:3000",
});

export { instance };
