import { Accordion as AccordionPrimitive } from "@base-ui/react/accordion"
import { cn } from "cn"

function Accordion({ className, ...props }: AccordionPrimitive.Root.Props) {
  return (
    <AccordionPrimitive.Root
      data-slot="accordion"
      className={cn("flex w-full flex-col", className)}
      {...props}
    />
  )
}

function AccordionItem({ className, ...props }: AccordionPrimitive.Item.Props) {
  return (
    <AccordionPrimitive.Item
      data-slot="accordion-item"
      className={cn("border-b border-input", className)}
      {...props}
    />
  )
}

function AccordionTrigger({
  className,
  children,
  ...props
}: AccordionPrimitive.Trigger.Props) {
  return (
    <AccordionPrimitive.Header className="flex">
      <AccordionPrimitive.Trigger
        data-slot="accordion-trigger"
        className={cn(
          "group/accordion-trigger flex flex-1 cursor-pointer items-center justify-between gap-6 rounded-lg py-6 text-left text-lg/[22px] font-semibold tracking-[-0.4px] focus-ring aria-disabled:pointer-events-none aria-disabled:opacity-50 md:text-xl",
          className
        )}
        {...props}
      >
        {children}
        <span
          aria-hidden="true"
          data-slot="accordion-trigger-icon"
          className="relative grid size-9 shrink-0 place-items-center rounded-full border border-input bg-white transition-[background-color,border-color,scale] duration-200 ease-out group-hover/accordion-trigger:border-teal/40 group-active/accordion-trigger:scale-[0.94] group-data-panel-open/accordion-trigger:border-teal group-data-panel-open/accordion-trigger:bg-teal"
        >
          {/* Plus turns into minus: the upright stroke lies down. */}
          <span className="absolute h-[1.5px] w-3 rounded-full bg-teal-ink transition-[background-color] duration-200 group-data-panel-open/accordion-trigger:bg-lime" />
          <span className="absolute h-[1.5px] w-3 rotate-90 rounded-full bg-teal-ink transition-[background-color,rotate] duration-200 ease-out group-data-panel-open/accordion-trigger:rotate-0 group-data-panel-open/accordion-trigger:bg-lime motion-reduce:transition-none" />
        </span>
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  )
}

function AccordionContent({
  className,
  children,
  ...props
}: AccordionPrimitive.Panel.Props) {
  return (
    <AccordionPrimitive.Panel
      data-slot="accordion-content"
      className="h-(--accordion-panel-height) overflow-hidden transition-[height,opacity] duration-250 ease-out data-ending-style:h-0 data-ending-style:opacity-0 data-starting-style:h-0 data-starting-style:opacity-0 motion-reduce:transition-[opacity]"
      {...props}
    >
      <div
        className={cn(
          "max-w-[640px] pb-7 text-base/[25px] text-teal-mute md:text-[17px]/[27px] [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground [&_p:not(:last-child)]:mb-4",
          className
        )}
      >
        {children}
      </div>
    </AccordionPrimitive.Panel>
  )
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent }
