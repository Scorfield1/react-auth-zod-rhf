import { z } from "zod";

const userSchemaRegister = z
  .object({
    nome: z.string().min(1, "Por favor, informe seu usuário."),
    email: z.string().email("Digite um e‑mail válido."),
    senha: z.string().min(6, "A senha deve ter pelo menos 6 caracteres."),
    confirmeSenha: z.string().min(6, "A senha deve ter pelo menos 6 caracteres."),
  })
  .refine((data) => data.senha === data.confirmeSenha, {
    message: "As senhas não coincidem.",
    path: ["confirmeSenha"], // mostra o erro no campo de confirmação
  });

export default userSchemaRegister;