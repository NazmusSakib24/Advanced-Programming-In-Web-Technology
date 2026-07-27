import { Body, Controller, Get,Param, Post, Put, Patch, Delete, UploadedFile, UseInterceptors, BadRequestException, Query, Res } from '@nestjs/common';
import { CourseService } from './course.service';
import { CreateCourseDto } from './dto/create-course-dto';
import { UpdateCourseDto } from './dto/update-course-dto';
import { FileInterceptor } from '@nestjs/platform-express';
import 'multer'
import type { Response } from 'express';
import { query, type Express } from 'express';
import { diskStorage } from 'multer';

@Controller('course')
export class CourseController {
    
    constructor(private readonly courseService: CourseService,){}

    @Get()
    getAllCourses(){
        return this.courseService.getAllCourses();
    }

     @Get('download')
    downloadFile(
        @Query('fileName') fileName:string,
        @Res() res:Response,
    )
    {
        res.sendFile(fileName,{
            root:'./uploads',
        });
    }

    @Get(':id')
    getCourseById(@Param('id') id: string){
        return this.courseService.getCourseById(id);
    }

    @Post()
    createCourse(@Body() dto:CreateCourseDto){
        return this.courseService.createCourse(dto);
    }

    @Put(':id')
    updateCourse(@Param('id') id: string, @Body() dto:UpdateCourseDto){
        return this.courseService.updateCourse(id,dto);
    }

    @Patch(':id')
    patchCourse(@Param('id') id:string, @Body() dto:UpdateCourseDto){
        return this.courseService.patchCourse(id,dto);
    }

    @Delete(':id')
    deleteCourse(@Param('id') id:string){
        return this.courseService.deleteCourse(id);
    }

    @Post(':id/material')
    @UseInterceptors(FileInterceptor('file',{
        storage: diskStorage({
            destination: './uploads',
            filename: (req, file, cb)=>{
                const filename = Date.now() + '_' + file.originalname;
                cb(null, filename);
            },
        }),
        fileFilter:(req, file, cb)=>{
            if(file.originalname.match(/^.*\.(jpg|jpeg|pdf)$/)){
                cb(null,true);
            }
            else{
                cb(
                    new BadRequestException(
                        'File not satisfied the accepted types',
                    ),
                    false,
                );
            }
        },
        limits: {
            fileSize: 3*1024*1024,
        }
    }),
    )
    uploadMaterial(
        @Param('id') id:string,
        @UploadedFile() file: Express.Multer.File,
    ){
        return this.courseService.uploadCourseMaterial(id,file);
    }

   
}
