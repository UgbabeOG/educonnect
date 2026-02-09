import { Award, FileText, UserCircle, Users, ClipboardList, TrendingUp } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function Benefits() {
  const studentBenefits = [
    {
      icon: <UserCircle className="h-8 w-8 text-primary" />,
      title: 'Digital Portfolio',
      description: 'Create a professional online portfolio to showcase your achievements, projects, and skills to the world.',
    },
    {
      icon: <FileText className="h-8 w-8 text-primary" />,
      title: 'Track Your Progress',
      description: 'Easily access your academic records, see your grades, and monitor your progress throughout your school years.',
    },
    {
      icon: <Award className="h-8 w-8 text-primary" />,
      title: 'Showcase Achievements',
      description: 'Highlight your awards, certificates, and extracurricular activities in one organized, accessible place.',
    },
  ];

  const teacherBenefits = [
    {
      icon: <ClipboardList className="h-8 w-8 text-accent" />,
      title: 'Effortless Record-Keeping',
      description: 'Manage student records, grades, and attendance with a secure and easy-to-use digital system.',
    },
    {
      icon: <Users className="h-8 w-8 text-accent" />,
      title: 'Holistic Student View',
      description: 'Gain a comprehensive understanding of each student’s academic journey and performance over time.',
    },
    {
      icon: <TrendingUp className="h-8 w-8 text-accent" />,
      title: 'Data-Driven Insights',
      description: 'Utilize analytics to identify trends, support student growth, and improve teaching strategies.',
    },
  ];

  return (
    <section className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">
            Why Choose EduConnect Taraba?
          </h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            A modern solution designed to meet the unique needs of students and educators in our community.
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-2 lg:gap-12">
          <Card className="animate-in fade-in slide-in-from-left-12 duration-500">
            <CardHeader>
              <CardTitle className="text-2xl font-bold font-headline text-primary">For Students</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {studentBenefits.map((benefit, index) => (
                <div key={index} className="flex items-start gap-4">
                  {benefit.icon}
                  <div>
                    <h3 className="text-lg font-semibold">{benefit.title}</h3>
                    <p className="text-muted-foreground">{benefit.description}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
          <Card className="animate-in fade-in slide-in-from-right-12 duration-500">
            <CardHeader>
              <CardTitle className="text-2xl font-bold font-headline text-accent">For Teachers</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {teacherBenefits.map((benefit, index) => (
                <div key={index} className="flex items-start gap-4">
                  {benefit.icon}
                  <div>
                    <h3 className="text-lg font-semibold">{benefit.title}</h3>
                    <p className="text-muted-foreground">{benefit.description}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
