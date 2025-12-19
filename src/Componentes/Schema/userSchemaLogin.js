import { z } from "zod";

const userSchemaLogin = z.object({
  usuario: z
    .string()
    .min(1, "Por favor, informe seu usuário."),
  password: z
    .string()
    .min(6, "A senha deve ter pelo menos 6 caracteres."),
});

export default userSchemaLogin;