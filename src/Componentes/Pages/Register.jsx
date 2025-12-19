import registerImage from '../../assets/undrow-register.png'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from "@hookform/resolvers/zod"
import userSchemaRegister from '../Schema/userSchemaRegister.js'

export default function Register() {
    const {register, handleSubmit, reset, formState: {errors, isValid}} = useForm({
        mode: 'onChange',
        resolver: zodResolver(userSchemaRegister)
    })

    const onSubmit = () => {
        alert('Cadastrado com sucesso...')
        reset()
    }

  return (
    <>
      <div className='max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 p-4 md:space-x-10'>
        <div className='hidden md:flex items-center justify-center'>
            <img 
            src={registerImage} alt="Imagem-registro"
            className='w-[500px] bg-contain'
            />
        </div>
        <form onSubmit={handleSubmit(onSubmit)} className='w-full md:w-[450px] h-[full flex flex-col gap-4 md:bg-white/5 md:backdrop-blur-lg md:border md:border-white/5 md:shadow-[0_0_10px_rgba(168,85,247,1.5)] md:p-8 md:rounded-lg'>
            <div>
                <h1 className='text-purple-500 text-3xl font-bold'>Cadastre-se agora</h1>
                <h2 className='text-purple-500 text-lg'>Conecte-se, descubra e seja feliz com a gente</h2>
            </div>
            <div className='flex flex-col gap-2'>
                <input 
                type="text"
                autoFocus
                placeholder='Digite seu usuário...'
                className='text-white w-full  p-3 placeholder:text-sm text-sm rounded-lg outline-none bg-purple-900 duration-200 focus:shadow-[0_0_10px_rgba(168,85,247,1.5)]'
                {...register('nome')}
                />
                {errors.nome && <span className='text-red-500 text-sm'>{errors.nome.message}</span>}
            </div>
            <div className='flex flex-col gap-2'>
                <input 
                type="email"
                placeholder='Digite seu email...'
                className='w-full p-3 text-white placeholder:text-sm text-sm rounded-lg outline-none bg-purple-900 duration-300 focus:shadow-[0_0_10px_rgba(168,85,247,1.5)]'
                {...register('email')}
                />
                {errors.email && <span className='text-red-500 text-sm'>{errors.email.message}</span>}
            </div>
            <div className='flex flex-col gap-2'>
                <input 
                type="password"
                placeholder='Digite sua senha...'
                className='w-full p-3 text-white placeholder:text-sm text-sm rounded-lg outline-none bg-purple-900 duration-300 focus:shadow-[0_0_10px_rgba(168,85,247,1.5)]'
                {...register('senha')}
                />
                <div className='w-full'>
                    {errors.senha && <span className='text-red-500 text-sm'>{errors.senha.message}</span>}
                </div>
            </div>
            <div className='flex flex-col gap-2'>
                <input 
                type="password"
                placeholder='Confirme sua senha...'
                className='w-full p-3 text-white placeholder:text-sm text-sm rounded-lg outline-none bg-purple-900 duration-300 focus:shadow-[0_0_10px_rgba(168,85,247,1.5)]'
                {...register('confirmeSenha')}
                />
                {errors.confirmeSenha && <span className='text-red-500 text-sm'>{errors.confirmeSenha.message}</span>}
            </div>

            <div>
                <button 
                disabled={!isValid}
                className='w-full text-center disabled:opacity-50 bg-purple-900 p-3.5 rounded-lg text-white font-bold duration-200 transition-colors hover:bg-purple-500'
                type='submit'>Enviar</button>
            </div>
            <div className='flex gap-2 justify-center'>
                <span className='text-white'>Já tem cadastro?</span>
                <Link to='/' className='text-purple-500 hover:underline'>Fazer login</Link>
            </div>
        </form>
      </div>
    </>
  )
}
