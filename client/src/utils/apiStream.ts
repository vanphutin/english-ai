import axios from "axios";

const apiStream = axios.create({
  baseURL: "http://localhost:8080/api/v1",
  headers: {
    "Content-Type": "application/json",
    Accept: "text/event-stream",
  },
});

export default apiStream;
