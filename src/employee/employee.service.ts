import { Injectable,NotFoundException  } from '@nestjs/common';
import { UpsertEmployeeDTO } from './dto/Upsert-employee.dto';

@Injectable()
export class EmployeeService {
    private employees;

    constructor() {
        this.employees = [
        {
            "id": 1,
            "email": "Isabelathings44@gmail.com",
            "nome": "Isabela"
        },
        {
            "id": 2,
            "email": "isapxxx00@gmail.com",
            "nome": "isabel"
        }
        ]
    }

    findAll() {
        return this.employees;
    }
     
    removeAll(){
        this.employees= [];
        return{message: "todas as informações foram removidos!"}
    }

    create(employee: UpsertEmployeeDTO ) {
        // last id porque eu quero controlar o próximo id
        const last_id: number = this.employees[this.employees.length - 1].id;
        const newEmployee= {
            "id": last_id + 1,
            ...employee
        };
        this.employees.push(newEmployee);
       
        return {message: "informações valido!", employee: newEmployee};
    }
    update(id: number, employeeDto: UpsertEmployeeDTO){  
        const index = this.employees.findIndex((e) => e.id === id);
     
        if (index === -1) {
            throw new NotFoundException(`Informações com ID ${id} não encontrado.`);
        }
     
        const updatedEmployee = {
            'id': this.employees[index].id,
            
            ...employeeDto                  
        };
    
        this.employees[index] = updatedEmployee; 
    
       
        return { message: `Informações com ID ${id} atualizado com sucesso!`, employees: updatedEmployee };
    }

}