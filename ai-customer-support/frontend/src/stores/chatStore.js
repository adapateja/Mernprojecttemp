import { makeAutoObservable } from "mobx";
import axios from "axios";

class ChatStore {
  messages = [];

  constructor() {
    makeAutoObservable(this);
  }

  async sendMessage(user, text) {
    const res = await axios.post("http://localhost:5000/api/chat", {
      user,
      message: text,
    });
    this.messages.push(res.data);
  }
}

export const chatStore = new ChatStore();
