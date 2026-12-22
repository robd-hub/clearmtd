import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

/**
 * Closed answers stay in the page's HTML (`hiddenUntilFound`), so search
 * engines and AI tools that do not run scripts can read them, and the
 * browser's find-in-page opens the right one.
 */
export function FaqList({
  faqs,
}: {
  faqs: { question: string; answer: string }[];
}) {
  return (
    <Accordion hiddenUntilFound className="border-y border-border">
      {faqs.map((faq, index) => (
        <AccordionItem key={faq.question} value={`faq-${index}`}>
          <AccordionTrigger className="py-4 text-base font-medium text-foreground hover:no-underline">
            {faq.question}
          </AccordionTrigger>
          <AccordionContent className="text-base leading-7 text-muted-foreground">
            {faq.answer}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
