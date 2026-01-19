import { IsNotEmpty, Length } from "class-validator";

export class CreateUserBody {
    @IsNotEmpty()
    @Length(5, 100)
    name: string;
    
    @IsNotEmpty({
        message: 'The user function should not be empty'
    })
    function: string;
}