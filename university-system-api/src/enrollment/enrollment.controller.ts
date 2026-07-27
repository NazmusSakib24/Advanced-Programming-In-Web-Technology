import { Controller,Body,Get,Post } from '@nestjs/common';
import { EnrollmentService } from './enrollment.service';

@Controller('enrollment')
export class EnrollmentController {
    constructor(private readonly enrollmentService: EnrollmentService){}

    @Get()
    getEnrollment(){
        return this.enrollmentService.getEnrollment();
    }

    @Post()
    enrollStudent(
        @Body('studentName') studentName:string,
        @Body('courseId') courseId: string,
    ){
        return this.enrollmentService.enrollStudent(
            studentName,
            courseId,
        )
    };
}
