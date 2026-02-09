import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

export default function Faq() {
  const faqs = [
    {
      question: 'What is EduConnect Taraba?',
      answer:
        'EduConnect Taraba is a digital platform designed for students and teachers in Taraba State. It provides tools for managing academic records, creating digital portfolios, and tracking educational progress in one central, secure location.',
    },
    {
      question: 'How do I sign up?',
      answer:
        "You can sign up by clicking the 'I\'m a Student' or 'I\'m a Teacher' buttons on our homepage. You will be guided through a simple registration process. Your school may also provide you with login credentials.",
    },
    {
      question: 'Is my data secure on the platform?',
      answer:
        'Yes, data security is our top priority. We use industry-standard encryption and security protocols to ensure that all your personal and academic information is kept safe and confidential.',
    },
    {
      question: 'Is there a cost to use EduConnect Taraba?',
      answer:
        'EduConnect Taraba is provided in partnership with educational bodies in the state. For most users, access is included as part of their school\'s services. Please check with your school administration for details.',
    },
    {
      question: 'Who can I contact for support?',
      answer:
        'If you have any questions or need assistance, please contact our support team at support@educonnecttaraba.ng. We are here to help you get the most out of the platform.',
    },
  ];

  return (
    <section className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">
            Frequently Asked Questions
          </h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Find answers to common questions about EduConnect Taraba.
          </p>
        </div>
        <div className="mx-auto max-w-3xl">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-lg font-semibold text-left">{faq.question}</AccordionTrigger>
                <AccordionContent className="text-base text-muted-foreground">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
