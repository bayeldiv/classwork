interface ITodo {
  message: string;
  author: string;
  datetime: string;
  _id: number;
}

namespace TODO {
  export type createTodoRes = ITodo[];
  export type createTodoReg = {
    message: string;
    authol: string;
  };
}
