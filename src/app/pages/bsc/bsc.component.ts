import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-bsc',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './bsc.component.html',
  styleUrls: ['./bsc.component.css']
})
export class BscComponent {

  courseData = [
    {
      label: 'Overview',
      value: `The Bachelor of Science (B.Sc.) is a comprehensive undergraduate program focused on scientific knowledge, practical skills, and analytical thinking. It is designed to equip students with a strong foundation in core science subjects along with hands-on laboratory experience and research exposure.`
    },
    {
      label: 'Duration',
      value: '3 Years (6 Semesters)'
    },
    {
      label: 'Eligibility',
      list: [
        'Completion of 10+2 (Higher Secondary) with Science stream from a recognized board',
        'Subjects typically include Physics, Chemistry, and/or Mathematics/Biology'
      ]
    },
    {
      label: 'Specializations',
      list: [
        'Physics',
        'Chemistry',
        'Mathematics',
        'Biology'
      ]
    },
    {
      label: 'Course Structure',
      list: [
        'Core Subjects (Major discipline)',
        'Practical / Laboratory Work',
        'Elective Subjects',
        'Skill Enhancement Courses',
        'Project Work / Research (in final year)'
      ]
    },
    {
      label: 'Key Skills Developed',
      list: [
        'Analytical and logical reasoning',
        'Problem-solving abilities',
        'Scientific research and experimentation',
        'Technical and laboratory skills',
        'Data analysis and interpretation'
      ]
    },
    {
      label: 'Career Opportunities',
      list: [
        'Research and Development',
        'Healthcare and Laboratory Services',
        'IT and Software Industry',
        'Education and Teaching',
        'Environmental and Agricultural sectors',
        'Pharmaceuticals and Biotechnology industries'
      ]
    },
    {
      label: 'Higher Studies Options',
      list: [
        'Master of Science (M.Sc.)',
        'MCA (Master of Computer Applications)',
        'MBA (Master of Business Administration)',
        'Professional courses (Data Science, AI, etc.)',
        'Competitive Exams (UPSC, State PSC, etc.)'
      ]
    },
    {
      label: 'Why Choose B.Sc.?',
      list: [
        'Strong foundation in scientific principles',
        'Practical and research-oriented learning',
        'Diverse career opportunities',
        'Pathway to advanced studies and specialization'
      ]
    },
    {
      label: 'Admission Process',
      value: 'Admissions are based on University of Kota guidelines.'
    }
  ];
}