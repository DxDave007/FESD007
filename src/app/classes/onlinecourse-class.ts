export class OnlineCourseClass {
 public courseId: number | undefined;
  public title: string | undefined;
  public description: string | undefined;
  public duration: number | undefined;
  public lecturer: string | undefined;
  public category: string | undefined;
  public promote: boolean | undefined;
  public courseImage: string | undefined;

}
export const courseMockup: OnlineCourseClass[] = [
    {courseId: 1, title: 'Microsoft 365', description: 'การใช้งานซอฟต์แวร์ใน ชุด Microsoft 365', duration: 30, 
        lecturer: 'อ.ฐิดามั่นคง ประสิทธิ์', category: 'Basic', promote: false, courseImage: 'https://dummyimage.com/600x400/000/bf00ff&text=%3C*-*%3E'},    
    {courseId: 2, title: 'Google Workspace', description: 'การใช้งานซอฟต์แวร์ใน ชุด Google Workspace', duration: 30, 
        lecturer: 'อ.บวรทัต นันทพจน์', category: 'Basic', promote: true, courseImage: 'https://dummyimage.com/600x400/000/bf00ff&text=%3C*-*%3E'},
    {courseId: 3, title: 'Infographic by Canva', description: 'การใช้งานโปรแกรม Canva ในการสร้าง Infographic', duration: 20, 
        lecturer: 'อ.เอกฉัท จงจรรยา', category: 'Graphics', promote: true, courseImage: 'https://dummyimage.com/600x400/000/bf00ff&text=%3C*-*%3E'},
    {courseId: 4, title: 'Java', description: 'การเขียนโปรแกรม เบื้องต้นด้วย Java', duration: 30, 
        lecturer: 'อ.นภัสสร รัศมีโชติ', category: 'Coding', promote: false, courseImage: 'https://dummyimage.com/600x400/000/bf00ff&text=%3C*-*%3E'},
    {courseId: 5, title: 'การวิเคราะห์ข้อมูลเบื้องต้น', description: 'การวิเคราะห์ข้อมูล เบื้องต้นด้วย Looker Studio', duration: 20, 
        lecturer: 'อ.ณัฏฐพล ปัทมเดชา', category: 'Other', promote: true, courseImage: 'https://dummyimage.com/600x400/000/bf00ff&text=%3C*-*%3E'}

]   