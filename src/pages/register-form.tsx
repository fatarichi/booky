// import { z } from 'zod';
// import { Link } from 'react-router-dom';
// import { useForm } from 'react-hook-form';
// import { zodResolver } from '@hookform/resolvers/zod';
// import { toast } from 'sonner';
// import { useNavigate } from 'react-router-dom';
// // import { useAuth } from '../hooks/useAuth';

// import {
//   Form,
//   FormField,
//   FormItem,
//   FormControl,
//   FormLabel,
//   FormMessage,
// } from '../components/ui/form';

// import { Input } from '../components/ui/input';
// import { PasswordInput } from '../components/ui/password-input';
// import { Button } from '../components/ui/button';
// import {
//   Card,
//   CardContent,
//   CardHeader,
//   CardTitle,
//   CardDescription,
// } from '../components/ui/card';

// const schema = z.object({
//   name: z.string().min(2, 'Nama minimal 2 karakter'),
//   email: z.string().email('Email tidak valid'),
//   password: z.string().min(6, 'Password minimal 6 karakter'),
// });

// type FormData = z.infer<typeof schema>;

// export default function RegisterPage() {
//   const navigate = useNavigate();
//   const { registerMutation } = useAuth();

//   const form = useForm<FormData>({
//     resolver: zodResolver(schema),
//     defaultValues: { name: '', email: '', password: '' },
//   });

//   async function onSubmit(values: FormData) {
//     try {
//       await registerMutation.mutateAsync(values);
//       toast.success('Registrasi berhasil. Silakan login.');
//       navigate('/login');
//     } catch (err: any) {
//       toast.error(err?.response?.data?.message || 'Register gagal');
//     }
//   }

//   return (
//     <section className='flex h-full min-h-screen w-full flex-col items-center justify-center bg-white px-4'>
//       <Card className='w-80 border-none'>
//         <CardHeader>
//           <CardTitle className='flex flex-1'>
//             {/* logo */}
//             <img src='./images/logo.png' alt='logo' className='mr-1.5 size-8' />
//             <span className='text-center align-middle text-2xl text-black'>
//               BOOKY
//             </span>
//           </CardTitle>
//           <CardTitle className='text-2xl'>Register</CardTitle>
//           <CardDescription>
//             Create your account to start borrowing books.
//           </CardDescription>
//         </CardHeader>

//         <CardContent>
//           <Form {...form}>
//             <form onSubmit={form.handleSubmit(onSubmit)} className='space-y-6'>
//               <FormField
//                 control={form.control}
//                 name='name'
//                 render={({ field }) => (
//                   <FormItem>
//                     <FormLabel>Nama</FormLabel>
//                     <FormControl>
//                       <Input {...field} />
//                     </FormControl>
//                     <FormMessage />
//                   </FormItem>
//                 )}
//               />

//               <FormField
//                 control={form.control}
//                 name='email'
//                 render={({ field }) => (
//                   <FormItem>
//                     <FormLabel>Email</FormLabel>
//                     <FormControl>
//                       <Input {...field} />
//                     </FormControl>
//                     <FormMessage />
//                   </FormItem>
//                 )}
//               />

//               <FormField
//                 control={form.control}
//                 name='nohp'
//                 render={({ field }) => (
//                   <FormItem>
//                     <FormLabel>Nama</FormLabel>
//                     <FormControl>
//                       <Input {...field} />
//                     </FormControl>
//                     <FormMessage />
//                   </FormItem>
//                 )}
//               />

//               <FormField
//                 control={form.control}
//                 name='password'
//                 render={({ field }) => (
//                   <FormItem>
//                     <FormLabel>Password</FormLabel>
//                     <FormControl>
//                       <PasswordInput {...field} />
//                     </FormControl>
//                     <FormMessage />
//                   </FormItem>
//                 )}
//               />

//               <FormField
//                 control={form.control}
//                 name='confirm-password'
//                 render={({ field }) => (
//                   <FormItem>
//                     <FormLabel>Confirm Password</FormLabel>
//                     <FormControl>
//                       <PasswordInput {...field} />
//                     </FormControl>
//                     <FormMessage />
//                   </FormItem>
//                 )}
//               />

//               <Button
//                 type='submit'
//                 className='bg-primary-300 hover:bg-primary-200 w-full rounded-full hover:text-black'
//                 disabled={registerMutation.isPending}
//               >
//                 {registerMutation.isPending ? 'Loading...' : 'Submit'}
//               </Button>
//               <div className='flex items-center justify-center'>
//                 <p>
//                   Already have an account?{' '}
//                   <Link
//                     to='/login'
//                     className='text-primary-300 hover:underline'
//                   >
//                     Log In
//                   </Link>
//                 </p>
//               </div>
//             </form>
//           </Form>
//         </CardContent>
//       </Card>
//     </section>
//   );
// }
