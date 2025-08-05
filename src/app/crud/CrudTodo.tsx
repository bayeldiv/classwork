import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api_crud } from "../index";

const usePostQuery = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (newMessage: { author: string; message: string }) => {
      const params = new URLSearchParams();
      params.append("author", newMessage.author);
      params.append("message", newMessage.message);

      const response = await api_crud.post("/messages", params, {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
      });

      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/messages"] });
    },
  });
};

const useGetQuery = () => {
  return useQuery({
    queryKey: ["messages"],
    queryFn: async () => {
      const res = await api_crud.get("/messages");
      return res.data;
    },
  });
};

export { usePostQuery, useGetQuery };
