# Contact copy

Route: `/contact`. Page job: one action, start a conversation. Marker convention as in the other copy files. Every "Book a call" link on the site lands here until a booking tool exists.

## meta

- title: `Contact Horizon Softech | Book a Call`
- description: `Tell Horizon Softech what you are trying to fix. A person who does this work reads every request and replies within one business day.`

## h1

`Tell us what you are trying to fix`

subhead: `A person who does this work reads every request and replies within one business day [confirm: owner and reply time]. No sales sequence.`

## Section 1: id `form`

heading: `Send us a note`

fields (four only):
1. `Name` (required)
2. `Work email` (required)
3. `Company` (required)
4. `What do you need?` (required, free text) placeholder: `A sentence or two is enough. For example: we want to use AI on claims intake but do not know where to start.`

submit label: `Book a call`

note under the form: `We will reply by email to agree a time.`

success state: heading `Thank you, we have your note` body: `We will reply within one business day [confirm: reply time]. If it is urgent, call [confirm: phone number].`

error state: `Something went wrong and your note did not send. Try again, or email [confirm: contact email address].`

validation messages:
- name: `Please enter your name.`
- email: `Please enter a work email address.`
- company: `Please enter your company.`
- message: `Please tell us a little about what you need.`

consent line: `We use your details only to reply to you. See our Privacy Policy.` → `/privacy`

spam protection: invisible to the visitor; no extra fields.

## Section 2: id `details`

heading: `Other ways to reach us`

items:
1. title: `Headquarters`
   body: `Horizon Softech Inc. [confirm: legal name], 637 Big Beaver Rd, Suite 101, Troy, MI 48083, USA [confirm: address]`
2. title: `Phone`
   body: `248-662-1606 [confirm: number]`
3. title: `Email`
   body: `info@horizonsoftech.net [confirm: monitored address]`
4. title: `India` 
   body: `[confirm: India office address and whether to publish it]`

note for engineer: omit any item whose value is not confirmed. The page reads correctly with only the form.

## Section 3: id `what-happens`

heading: `What happens next`

items:
1. `A person reads your note.` `Not an auto-responder, not a sales queue.`
2. `We reply to agree a time.` `Usually a 30-minute call. [confirm: call length]`
3. `On the call, we ask questions.` `If we are not the right firm, we will say so and point you somewhere useful.`

## Secondary offer (not on the page at launch)

A short capability overview as a download for people who are not ready to talk. Not built; do not link or show a placeholder. Needs a ticket and confirmed content.

## Careers redirect line

`Looking for a job? See careers.` → `/careers`
