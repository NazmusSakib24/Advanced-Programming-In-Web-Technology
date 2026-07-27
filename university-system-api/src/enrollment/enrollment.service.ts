import { Injectable,Inject, forwardRef } from '@nestjs/common';
import { CourseService } from 'src/course/course.service';
import { NotificationService } from 'src/notification/notification.service';

@Injectable()
export class EnrollmentService {
    constructor(private courseService: CourseService,
        @Inject(forwardRef(()=>NotificationService))
        private notificationService: NotificationService,
    ){}

    getEnrollment(){
        return {
            message: 'All enrollment fetched',
            data: [],
        };
    }

    enrollStudent(studentName: string, courseId: string){
        const course = this.courseService.getCourseById(courseId);
        this.notificationService.sendNotification(
            studentName,
            'Enrolled Succesfull',
        )
        return{
            message: 'Student enrolled successfully',
            student: studentName,
            course,
        };
    }
}
