import { IsEmail, IsNotEmpty, IsString,Length } from "class-validator";
export class UpsertEmployeeDTO {
    @IsEmail()
    @IsString()
    @IsNotEmpty()
    @Length(2, 50)
    email: string;
    nome: string;
}
