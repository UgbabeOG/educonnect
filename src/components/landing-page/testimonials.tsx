import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: 'Mrs. Aisha Bello',
      role: 'Teacher, Jalingo',
      avatarId: 'testimonial-teacher',
      text: "EduConnect has revolutionized how I manage my class records. It saves me hours of paperwork and gives me a clearer picture of each student's progress. It's a game-changer for education in Taraba.",
    },
    {
      id: 2,
      name: 'Samuel John',
      role: 'Student, Wukari',
      avatarId: 'testimonial-student-male',
      text: "My digital portfolio on EduConnect helped me secure an internship. I could easily share my best projects and academic achievements. I feel more prepared for my future.",
    },
    {
      id: 3,
      name: 'Fatima Garba',
      role: 'Student, Gembu',
      avatarId: 'testimonial-student-female',
      text: "I love that all my school reports and certificates are in one safe place online. I can access them anytime, and I don't have to worry about losing important documents anymore.",
    },
  ];

  return (
    <section className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">
            Voices from Our Community
          </h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Hear what teachers and students across Taraba State are saying about EduConnect.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 animate-in fade-in-0 slide-in-from-bottom-12 duration-500">
          {testimonials.map((testimonial) => {
            const avatarImage = PlaceHolderImages.find((img) => img.id === testimonial.avatarId);
            return (
              <Card key={testimonial.id} className="flex flex-col">
                <CardContent className="pt-6 flex-1">
                  <blockquote className="text-lg italic text-foreground">
                    "{testimonial.text}"
                  </blockquote>
                </CardContent>
                <CardHeader>
                  <div className="flex items-center gap-4">
                    <Avatar>
                      {avatarImage && <AvatarImage src={avatarImage.imageUrl} alt={testimonial.name} data-ai-hint={avatarImage.imageHint} />}
                      <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-semibold">{testimonial.name}</p>
                      <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                    </div>
                  </div>
                </CardHeader>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
