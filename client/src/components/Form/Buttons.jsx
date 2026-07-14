import { Button } from "../ui/button"
import { RotateCw } from 'lucide-react';

const Buttons = ( {text,isPanding} ) => {
  return (
    <Button 
        disabled={isPanding}
        className="capitalize mt-2">
            {
                isPanding 
                ? <><RotateCw className="animate-spin"/><span>Please wait...</span></>
                :<p>{text}</p>
            }
        </Button>
  )
}
export default Buttons