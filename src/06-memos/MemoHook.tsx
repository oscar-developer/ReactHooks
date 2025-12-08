import { Button } from "@/components/ui/button"
import { MyTitle } from "./ui/MyTitle"
import { useCallback, useState } from "react";
import { MySubTitle } from "./ui/MySubTitle";



const handleMyAPICall = (myValue: string) => {
    console.log('Llamar a mi API');
}

export const MemoHook = () => {

    const [title, setTitle] = useState('Hola');
    const [subTitle, setSubTitle] = useState('Mundo');


    // const handleMyAPICall = useCallback(() => {

    //     console.log('Llamando a la API - ', subTitle);

    // },[subTitle]);


  return (
    <div className="bg-gradient flex flex-col gap-4">
        <h1 className="text-2xl font-thin text-white">Memo App</h1>

        <MyTitle title={title} />
        <MySubTitle 
            subtitle={subTitle}
            callMyAPI={handleMyAPICall} 
        />
        


        <Button className="bg-blue-500 text-white px-4 py-2 rounded-md cursor-pointer"
        onClick={()=> setTitle('Hello, '+new Date().getTime())}
        >
            Cambiar titulo
        </Button>
        <Button className="bg-blue-500 text-white px-4 py-2 rounded-md cursor-pointer"
        onClick={()=> setSubTitle('World, ')}
        >
            Cambiar subtitulo
        </Button>
    </div>
  )
}
