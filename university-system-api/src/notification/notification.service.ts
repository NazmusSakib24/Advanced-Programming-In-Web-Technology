import { Injectable, Inject, forwardRef } from '@nestjs/common';
import { EnrollmentService } from '../enrollment/enrollment.service';

@Injectable()
export class NotificationService {

    constructor(
        @Inject(forwardRef(() => EnrollmentService))
        private enrollmentService: EnrollmentService,
    ) {}

    sendNotification(studentName: string, message: string) {
        return {
            message,
            student: studentName,
        };
    }

    checkEnrollmentAndNotify(
        studentName: string,
        courseId: string,
    ) {

        const enrollment =
            this.enrollmentService.getEnrollment();

        return {
            student: studentName,
            courseId,
            enrollment,
        };
    }

}