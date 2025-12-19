import { Link } from "react-router-dom"
import uiUx from '../../assets/UX - UI.png'
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import userSchemaLogin from '../Schema/userSchemaLogin.js';



export default function Login() {
    const {register, handleSubmit,reset, formState: {errors, isValid}} = useForm({
        mode: 'onChange',
        resolver: zodResolver(userSchemaLogin)
    })

    const onSubmit = (data) => {
        console.log(data)
        alert('Logado com sucesso..')
        reset()
    }

  return (
    <>  
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 place-items-center">
            <div className="flex flex-col">
                <div>
                    <h1 className="text-3xl font-bold text-purple-500 text-center md:text-start">
                        Faça seu login
                    </h1>
                    <h2 className="text-2xl font-bold text-purple-500 tracking-wider">
                        E entre para o nosso time
                    </h2>
                </div>

                <div className="hidden md:flex ">
                    <img src={uiUx} alt="UX-UI"
                    className="w-[450px]"
                    />
                </div>
            </div>
            <div className="flex flex-col gap-4 bg-purple-600/10 rounded-lg p-8 md:bg-white/5 md:backdrop-blur-lg md:border md:border-white/5 md:shadow-[0_0_10px_rgba(168,85,247,1.5)] md:p-8 md:rounded-lg ">
                <h1 className="font-bold text-3xl text-center text-purple-500">
                    LOGIN
                </h1>
                <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6 ">
                    <div className="flex flex-col gap-1">
                        <label className="text-gray-400" htmlFor="user">Usuário</label>
                        <input 
                        type="text"
                        id="user"
                        placeholder="Digite seu usuário..."
                        className="p-3.5 bg-purple-600/10 rounded-lg text-white text-sm outline-none focus:shadow-[0_0_10px_rgba(168,85,247,1.5)]"
                        {...register('usuario')}
                        />
                        {errors.usuario && <span className="text-sm text-red-500">{errors.usuario.message}</span>}
                    </div>

                    <div className="flex flex-col gap-1">
                        <label className="text-gray-400" htmlFor="senha">Senha</label>
                        <input 
                        type="password" 
                        id="senha"
                        placeholder="Digite sua senha..."
                        className="p-3.5 bg-purple-600/10 rounded-lg disabled:opacity-50 text-white text-sm outline-none duration-100 focus:shadow-[0_0_10px_rgba(168,85,247,1.5)]"
                        {...register('password')}
                        />
                        {errors.password && <span className="text-red-500 text-sm">{errors.password.message}</span>}
                    </div>

                    <div>
                        <button 
                        disabled={!isValid}
                        className="py-2 w-full text-black disabled:opacity-50 bg-purple-500 font-semibold tracking-wider rounded transition-colors duration-200 hover:bg-purple-400"
                        type="submit">LOGIN</button>
                    </div>
                </form>

                <div>
                    <span className="text-white">Não tem cadastro? <Link to='registro' className="text-purple-500 hover:underline">Cadastre-se agora!</Link></span>
                </div>
            </div>
        </div>
    </>
  )
}
