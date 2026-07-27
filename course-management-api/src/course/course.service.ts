import { Injectable } from '@nestjs/common';
import { CreateCourseDto } from './dto/create-course-dto';
import { UpdateCourseDto } from './dto/update-course-dto';

@Injectable()
export class CourseService {
    getAllCourses(){
        return{
            message: "All courses fetched successfully",
            data: [],
        };
    }

    getCourseById(id:string){
        return {
            message: "Course fetched successfully",
            id,
        };
    }

    createCourse(dto: CreateCourseDto){
        return {
            message: "Course Created Successfully",
            data:dto,
        };
    }

    updateCourse(id:string, dto:UpdateCourseDto){
        return {
            message: "Course Updated Successfully",
            id,
            data:dto,
        };
    }

    patchCourse(id:string, dto:UpdateCourseDto ){
        return {
            message: "Course Patched Successfully",
            id,
            updatedFields: Object.keys(dto), 
        };
    }

    deleteCourse(id:string){
        return {
            message: "Course deleted successfully",
            id,
        };
    }

    uploadCourseMaterial(id: string, file: any) {
        return {
            message: 'Material uploaded successfully',
            courseId: id,
            originalName: file.originalname,
            filename: file.filename,
        };
    }
    
}
