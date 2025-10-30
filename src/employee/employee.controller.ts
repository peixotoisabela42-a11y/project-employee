import { Body, Controller, Delete, Get, Param, Post, Put ,ParseIntPipe } from '@nestjs/common';
import { EmployeeService } from './employee.service';
import {   UpsertEmployeeDTO } from './dto/Upsert-employee.dto';

@Controller('employee')
export class EmployeeController {
    constructor(private readonly customersService: EmployeeService) {}

    @Get('/')
    findAll() {
        return this.customersService.findAll();
    }

    @Post('/')
    create(@Body() employeebody: UpsertEmployeeDTO ) {
        return this.customersService.create(employeebody);
    }
    @Put(':id')
    update(
        @Param('id', ParseIntPipe) id: number,  
        @Body() employeeDto: UpsertEmployeeDTO,
    ) {
        return this.customersService.update(id, employeeDto);
    }
    @Delete('/')
    removeAll(){
        return this.customersService.removeAll();
    }
}