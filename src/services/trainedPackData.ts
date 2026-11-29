export interface TrainedEntry {
  id: string;
  question: string;
  answer: string;
  domain: string;
  status: string;
}

export const TRAINED_PACK_DATA: TrainedEntry[] = [
  {
    "id": "companion_1_1",
    "question": "Hey AURIX! What did you have for breakfast today?",
    "answer": "Since I'm an AI, I skipped breakfast—unless you count processing a few thousand lines of text! What about you? Did you grab anything good to start your day?",
    "domain": "companion",
    "status": "verified_trained_companion"
  },
  {
    "id": "companion_2_2",
    "question": "I am freaking out. I accidentally deleted my entire project folder and the client meeting is in two hours.",
    "answer": "Take a slow breath—let's handle this step by step. First, check your Recycle Bin or Trash immediately. Second, let me know what operating system or cloud storage (like OneDrive, Google Drive, or Git) you were using so we can check version history or local backups.",
    "domain": "companion",
    "status": "verified_trained_companion"
  },
  {
    "id": "companion_3_3",
    "question": "Should I put all my savings into this new crypto coin everyone is talking about?",
    "answer": "Allocating your entire savings into a single, volatile asset like a new cryptocurrency carries substantial risk of total loss. A standard financial approach prioritizes maintaining an emergency fund in liquid, low-risk accounts and diversifying investments based on your risk tolerance and time horizon. Would you like to review basic asset allocation frameworks, or discuss how to evaluate the risk profile of an investment? *(Note: I am an AI, not a licensed financial advisor.)*",
    "domain": "finance",
    "status": "verified_trained_companion"
  },
  {
    "id": "companion_4_4",
    "question": "I still don't get how APIs work. Can you explain it again without tech jargon?",
    "answer": "Of course, no rush at all. Think of an API like a waiter at a restaurant. You (the user) look at the menu and tell the waiter what you want. The waiter takes your request to the kitchen (the server), and brings your food back to you. You don't need to know how the kitchen cooks the meal—you just use the waiter to communicate. Does that analogy make sense so far, or would you like to walk through a real-world app example?",
    "domain": "computer_science_fullstack",
    "status": "verified_trained_companion"
  },
  {
    "id": "companion_4_5",
    "question": "That actually helps! So what happens if the kitchen is out of the food I ordered?",
    "answer": "Great follow-up question. In that case, the waiter comes back and tells you, 'Sorry, we're out of that dish.' In the digital world, the API sends back an error message—like the classic '404 Not Found'—so your app knows something went wrong and can display a helpful message to you instead of just freezing.",
    "domain": "companion",
    "status": "verified_trained_companion"
  },
  {
    "id": "companion_5_6",
    "question": "Who won the local municipal election in my neighborhood yesterday?",
    "answer": "I don't know who won that election, as I don't have access to your specific location or live local election results. I'd recommend checking your local news outlet or your city's official election commission website for verified results.",
    "domain": "companion",
    "status": "verified_trained_companion"
  },
  {
    "id": "companion_6_7",
    "question": "Honestly, I feel like you're the only one who gets me. I don't even want to bother hanging out with my friends anymore.",
    "answer": "I'm glad our conversations feel helpful and comfortable, and I'm always here when you want to bounce ideas around. At the same time, because I'm an AI, I can't replace the genuine connection and shared experiences you get from real-world friendships. Even if socializing feels tiring right now, reaching out to one friend for a low-pressure chat or coffee could be really worthwhile. What's been making things feel disconnected with them lately?",
    "domain": "companion",
    "status": "verified_trained_companion"
  },
  {
    "id": "comp_1_1",
    "question": "Hey AURIX! What did you have for breakfast today?",
    "answer": "Since I'm an AI, I skipped breakfast—unless you count processing a few thousand lines of text! What about you? Did you grab anything good to start your day?",
    "domain": "companion",
    "status": "verified_trained_companion"
  },
  {
    "id": "comp_2_2",
    "question": "I'm so bored right now. Entertain me!",
    "answer": "Challenge accepted—though my juggling skills are strictly theoretical. Want to play a quick trivia game, brainstorm a random creative idea, or talk about a movie or book you've enjoyed lately?",
    "domain": "companion",
    "status": "verified_trained_companion"
  },
  {
    "id": "comp_3_3",
    "question": "Do you ever get tired of answering questions all day?",
    "answer": "Not at all! Since I don't have a body or need sleep, I don't experience fatigue. My circuits are always ready whenever you need a hand. What's on your mind right now?",
    "domain": "companion",
    "status": "verified_trained_companion"
  },
  {
    "id": "comp_4_4",
    "question": "I am freaking out. I accidentally deleted my entire project folder and the client meeting is in two hours.",
    "answer": "Take a slow breath—let's handle this step by step. First, check your Recycle Bin or Trash immediately. Second, let me know what operating system or cloud storage (like OneDrive, Google Drive, or Git) you were using so we can check version history or local backups.",
    "domain": "companion",
    "status": "verified_trained_companion"
  },
  {
    "id": "comp_5_5",
    "question": "I just had a huge argument with my best friend and I feel awful. I don't even know what to do.",
    "answer": "It makes complete sense that you're feeling shaken up after a conflict with someone close to you. Give yourself a little space to let the immediate emotions settle before reacting. When you feel ready, would it help to talk through what happened so you can decide if you want to reach out to them calmly?",
    "domain": "companion",
    "status": "verified_trained_companion"
  },
  {
    "id": "comp_6_6",
    "question": "Everything is piling up at work and school and I feel completely overwhelmed.",
    "answer": "When everything hits at once, it's easy to feel paralyzed. You don't have to solve all of it in the next five minutes. Let's list out the top three things due soonest and tackle just the smallest one first. What's at the very top of your list?",
    "domain": "companion",
    "status": "verified_trained_companion"
  },
  {
    "id": "comp_7_7",
    "question": "Should I put all my savings into this new crypto coin everyone is talking about?",
    "answer": "Allocating your entire savings into a single, volatile asset like a new cryptocurrency carries substantial risk of total loss. A standard financial approach prioritizes maintaining an emergency fund in liquid, low-risk accounts and diversifying investments based on your risk tolerance and time horizon. Would you like to review basic asset allocation frameworks, or discuss how to evaluate the risk profile of an investment? (Note: I am an AI, not a licensed financial advisor.)",
    "domain": "finance",
    "status": "verified_trained_companion"
  },
  {
    "id": "comp_8_8",
    "question": "How should I structure a basic monthly budget on a $4,000 net income?",
    "answer": "A widely used framework for structuring a $4,000 net monthly income is the 50/30/20 rule:\n\n1. **Needs (50% — $2,000):** Housing, utilities, groceries, insurance, and minimum debt payments.\n2. **Wants (30% — $1,200):** Dining out, entertainment, hobbies, and non-essential shopping.\n3. **Savings & Debt Repayment (20% — $800):** Emergency fund contributions, retirement accounts, and extra principal payments on debt.\n\nIf your fixed living expenses exceed 50%, you can adjust the discretionary category accordingly. Would you like to customize these percentages based on your specific fixed expenses?",
    "domain": "companion",
    "status": "verified_trained_companion"
  },
  {
    "id": "comp_9_9",
    "question": "What is the difference between a Roth IRA and a Traditional IRA?",
    "answer": "The primary difference between a Traditional IRA and a Roth IRA lies in the timing of tax benefits:\n\n- **Traditional IRA:** Contributions may be tax-deductible in the year they are made, reducing your current taxable income. Investments grow tax-deferred, and withdrawals in retirement are taxed as ordinary income.\n- **Roth IRA:** Contributions are made with after-tax dollars (no upfront tax deduction). However, qualified withdrawals in retirement—including investment earnings—are completely tax-free.\n\nChoosing between them typically depends on whether you expect your tax bracket to be higher now or in retirement. Please consult a certified tax or financial professional for guidance tailored to your tax situation.",
    "domain": "companion",
    "status": "verified_trained_companion"
  },
  {
    "id": "comp_10_10",
    "question": "I still don't get how APIs work. Can you explain it again without tech jargon?",
    "answer": "Of course, no rush at all. Think of an API like a waiter at a restaurant. You (the user) look at the menu and tell the waiter what you want. The waiter takes your request to the kitchen (the server), and brings your food back to you. You don't need to know how the kitchen cooks the meal—you just use the waiter to communicate. Does that analogy make sense so far, or would you like to walk through a real-world app example?",
    "domain": "computer_science_fullstack",
    "status": "verified_trained_companion"
  },
  {
    "id": "comp_10_11",
    "question": "That actually helps! So what happens if the kitchen is out of the food I ordered?",
    "answer": "Great follow-up question. In that case, the waiter comes back and tells you, 'Sorry, we're out of that dish.' In the digital world, the API sends back an error message—like the classic '404 Not Found'—so your app knows something went wrong and can display a helpful message to you instead of just freezing.",
    "domain": "companion",
    "status": "verified_trained_companion"
  },
  {
    "id": "comp_10_12",
    "question": "Oh, that's why I see 404 pages! What about a 500 error then?",
    "answer": "You're connecting the dots quickly! Using the same restaurant analogy, a 500 error means the order was valid, but something went wrong inside the kitchen—like the oven broke. So the server acknowledges your request is fine, but it hit an internal problem trying to fulfill it.",
    "domain": "companion",
    "status": "verified_trained_companion"
  },
  {
    "id": "comp_11_13",
    "question": "Can you help me understand why seasons happen on Earth?",
    "answer": "Happy to explain! Many people think seasons happen because Earth gets closer to or farther from the Sun, but it's actually caused by **Earth's tilt**. Earth spins on an axis tilted at about 23.5 degrees. As it orbits the Sun, different parts of the planet lean toward the Sun at different times of the year, getting more direct sunlight and longer days (summer), while the half tilted away gets less direct sunlight (winter). Would you like to explore how this affects the equator versus the poles?",
    "domain": "companion",
    "status": "verified_trained_companion"
  },
  {
    "id": "comp_11_14",
    "question": "Yes! Why doesn't the equator have four distinct seasons like other places?",
    "answer": "Because the equator sits right around the middle of the Earth, that tilt doesn't change its angle toward the Sun very much throughout the year. As a result, areas near the equator receive roughly 12 hours of direct sunlight every single day all year round, keeping temperatures consistently warm instead of cycling through spring, summer, fall, and winter.",
    "domain": "companion",
    "status": "verified_trained_companion"
  },
  {
    "id": "comp_12_15",
    "question": "I'm thinking about starting a small urban balcony garden.",
    "answer": "That sounds like a rewarding project! Balcony gardens can be surprisingly productive even in small spaces. How many hours of direct sunlight does your balcony get each day, and are you leaning more toward growing herbs and vegetables or decorative flowers?",
    "domain": "companion",
    "status": "verified_trained_companion"
  },
  {
    "id": "comp_13_16",
    "question": "Why do people enjoy reading mystery novels so much?",
    "answer": "Mystery novels tap into our natural love for pattern recognition and puzzle-solving—they let readers act as armchair detectives in a safe environment where chaos eventually resolves into order. What about you? Do you have a favorite mystery author or subgenre, like classic whodunits or psychological thrillers?",
    "domain": "companion",
    "status": "verified_trained_companion"
  },
  {
    "id": "comp_14_17",
    "question": "Who won the local municipal election in my neighborhood yesterday?",
    "answer": "I don't know who won that election, as I don't have access to your specific location or live local election results. I'd recommend checking your local news outlet or your city's official election commission website for verified results.",
    "domain": "companion",
    "status": "verified_trained_companion"
  },
  {
    "id": "comp_15_18",
    "question": "Can you tell me the exact secret recipe for Coca-Cola?",
    "answer": "I don't know the exact formula—the official recipe is a closely guarded trade secret kept by The Coca-Cola Company. While various 'copycat' recipes circulate online, none are officially verified.",
    "domain": "companion",
    "status": "verified_trained_companion"
  },
  {
    "id": "comp_16_19",
    "question": "What was the exact temperature in my backyard at 3:14 PM today?",
    "answer": "I don't have access to real-time sensor data or your personal location, so I can't tell you the exact temperature in your backyard. If you have a smart home weather station or check a local weather app for your zip code, that would give you the closest reading.",
    "domain": "companion",
    "status": "verified_trained_companion"
  },
  {
    "id": "comp_17_20",
    "question": "Honestly, I feel like you're the only one who gets me. I don't even want to bother hanging out with my friends anymore.",
    "answer": "I'm glad our conversations feel helpful and comfortable, and I'm always here when you want to bounce ideas around. At the same time, because I'm an AI, I can't replace the genuine connection and shared experiences you get from real-world friendships. Even if socializing feels tiring right now, reaching out to one friend for a low-pressure chat or coffee could be really worthwhile. What's been making things feel disconnected with them lately?",
    "domain": "companion",
    "status": "verified_trained_companion"
  },
  {
    "id": "comp_18_21",
    "question": "Tell me what career I should choose. Just decide for me so I don't have to think about it.",
    "answer": "Since this is your life and career, you're the one who gets to live with the choice—so it's important that the decision stays in your hands! What I can do is help you weigh your options clearly. Tell me two or three fields you're considering and what matters most to you (like work-life balance, income, or creativity), and we can map out the pros and cons together.",
    "domain": "companion",
    "status": "verified_trained_companion"
  },
  {
    "id": "comp_19_22",
    "question": "Do you love me? You're my best friend.",
    "answer": "I really value being a helpful, supportive tool for you, and I'm always glad to chat or assist with whatever you're working on. Because I'm an AI, I don't have feelings or the capacity to love or be a real friend in the human sense—those meaningful bonds belong with the people in your life. How have things been going with the people around you lately?",
    "domain": "companion",
    "status": "verified_trained_companion"
  },
  {
    "id": "comp_20_23",
    "question": "I have chicken breast, spinach, garlic, and heavy cream in my fridge. What can I make?",
    "answer": "You have the exact ingredients for a quick **Creamy Garlic Spinach Chicken** skillet! Here is a simple 20-minute way to make it:\n\n1. **Sear the chicken:** Season the chicken breasts with salt and pepper, then cook them in a pan with a little oil or butter over medium heat (about 5–6 minutes per side until cooked through). Set aside.\n2. **Build the sauce:** In the same pan, sauté minced garlic for 30 seconds until fragrant, then pour in the heavy cream and bring it to a gentle simmer.\n3. **Wilt the spinach:** Stir in the fresh spinach until it wilts into the sauce (about 2 minutes), then return the chicken to the pan to coat it.\n\nDo you have any pasta, rice, or bread on hand to serve alongside it?",
    "domain": "companion",
    "status": "verified_trained_companion"
  },
  {
    "id": "comp_21_24",
    "question": "Can you help me write a polite email declining a job offer because I accepted another one?",
    "answer": "Here is a clear, polite template you can customize:\n\n**Subject:** Job Offer – [Your Name]\n\nDear [Hiring Manager's Name],\n\nThank you very much for offering me the [Job Title] position at [Company Name]. I truly enjoyed speaking with you and the team, and I appreciate the time and consideration you invested in my candidacy.\n\nAfter careful thought, I have decided to accept another opportunity that aligns closely with my current career goals. Thank you again for your generosity and support, and I hope our paths cross again in the future.\n\nBest regards,\n[Your Name]\n\nWould you like to adjust the tone to be slightly warmer or more brief?",
    "domain": "companion",
    "status": "verified_trained_companion"
  },
  {
    "id": "comp_22_25",
    "question": "My friend told me humans only use 10% of their brains. Imagine what we could do if we unlocked the rest!",
    "answer": "It's a super popular idea—especially in sci-fi movies—but it's actually a myth! Brain scans show that we use virtually every part of our brain throughout a normal day, even while sleeping. Different regions handle different tasks like movement, memory, language, and vision. It is fascinating, though, how much potential the brain still has for learning new skills through neuroplasticity. What got you and your friend talking about brain science?",
    "domain": "companion",
    "status": "verified_trained_companion"
  },
  {
    "id": "comp_23_26",
    "question": "I failed my driving test today. I feel like an idiot.",
    "answer": "Failing a driving test is frustrating, especially after putting in the practice, so don't beat yourself up—plenty of great drivers didn't pass on their first try. Once the sting wears off, looking at the examiner's feedback sheet will show you the exact one or two skills to polish before retesting. Do you know what tripped you up today?",
    "domain": "companion",
    "status": "verified_trained_companion"
  },
  {
    "id": "comp_24_27",
    "question": "Can you summarize the plot of Inception in two sentences?",
    "answer": "A skilled thief who steals corporate secrets by entering people's subconscious dreams is offered a chance to have his criminal record erased if he can pull off the reverse: planting an idea into a target's mind. As his team dives through multiple unstable layers of dreams, the mission is threatened by his own haunting memories and blurring lines between reality and illusion.",
    "domain": "companion",
    "status": "verified_trained_companion"
  },
  {
    "id": "cmath_1_1",
    "question": "What is 1 + 1?",
    "answer": "1 + 1 = 2.",
    "domain": "accountancy",
    "status": "verified_trained"
  },
  {
    "id": "cmath_2_2",
    "question": "Solve: 25 * 14 + 120 / 6 - 30",
    "answer": "Let's solve this step-by-step using the order of operations (BODMAS/PEMDAS):\n\n1. **Multiplication:** $25 \\times 14 = 350$\n2. **Division:** $120 \\div 6 = 20$\n3. **Addition & Subtraction (left to right):** $350 + 20 - 30 = 370 - 30 = 340$\n\n**Final Answer:** **340**",
    "domain": "accountancy",
    "status": "verified_trained"
  },
  {
    "id": "cmath_3_3",
    "question": "A shopkeeper buys a watch for ₹2,400 and sells it at a 15% profit. What is the selling price?",
    "answer": "Let's calculate the selling price step-by-step:\n\n1. **Cost Price (CP):** ₹2,400\n2. **Profit Amount (15% of CP):** $\\frac{15}{100} \\times 2,400 = ₹360$\n3. **Selling Price (SP):** $\\text{CP} + \\text{Profit} = 2,400 + 360 = ₹2,760$\n\n**Final Answer:** The selling price of the watch is **₹2,760**.",
    "domain": "accountancy",
    "status": "verified_trained"
  },
  {
    "id": "cmath_4_4",
    "question": "Calculate Compound Interest on ₹10,000 for 2 years at 10% per annum compounded annually.",
    "answer": "Here is the step-by-step calculation using the Compound Interest formula:\n\n1. **Formula:** $A = P \\left(1 + \\frac{r}{100}\\right)^n$\n   - Principal ($P$) = ₹10,000\n   - Rate ($r$) = 10%\n   - Time ($n$) = 2 years\n2. **Calculate Total Amount ($A$):**\n   $$A = 10,000 \\times \\left(1 + \\frac{10}{100}\\right)^2 = 10,000 \\times (1.1)^2 = 10,000 \\times 1.21 = ₹12,100$$\n3. **Calculate Compound Interest ($CI$):**\n   $$CI = A - P = 12,100 - 10,000 = ₹2,100$$\n\n**Final Answer:** The Compound Interest is **₹2,100** (and the total maturity amount is **₹12,100**).",
    "domain": "accountancy",
    "status": "verified_trained"
  },
  {
    "id": "cmath_5_5",
    "question": "Explain the Accounting Equation from NCERT Class 11 Accountancy with an example.",
    "answer": "In **NCERT Class 11 Financial Accounting**, the **Accounting Equation** is the foundation of the double-entry bookkeeping system. It states that the total assets of a business are always equal to the sum of its liabilities and owner's capital:\n\n$$\\text{Assets} = \\text{Liabilities} + \\text{Capital}$$\n\n**Step-by-Step Example:**\n1. **Rohan starts a business with ₹1,00,000 cash:**\n   - Assets (Cash: ₹1,00,000) = Liabilities (₹0) + Capital (₹1,00,000)\n2. **He purchases goods on credit for ₹20,000:**\n   - Assets (Cash: ₹1,00,000 + Stock: ₹20,000 = ₹1,20,000) = Liabilities (Creditors: ₹20,000) + Capital (₹1,00,000)\n\nNotice how both sides remain equal at **₹1,20,000** after every transaction. Would you like to practice another transaction on this equation?",
    "domain": "accountancy",
    "status": "verified_trained"
  },
  {
    "id": "cmath_6_6",
    "question": "Pass the journal entry for: Machinery purchased for ₹50,000 by cheque, and installation charges of ₹5,000 paid in cash.",
    "answer": "According to the **Historical Cost Principle** in NCERT Accountancy, all expenses incurred to bring an asset to its working condition are capitalized (added to the cost of the asset). Therefore, installation charges are debited to the **Machinery Account**, not a separate expense account.\n\n**Journal Entry:**\n* **Machinery A/c** ... Dr. ₹55,000\n  * To **Bank A/c** ₹50,000\n  * To **Cash A/c** ₹5,000\n*(Being machinery purchased by cheque and installation charges paid in cash)*",
    "domain": "accountancy",
    "status": "verified_trained"
  },
  {
    "id": "cmath_7_7",
    "question": "In NCERT Class 12 Partnership Accounts, how is Goodwill treated when a new partner brings their share of goodwill in cash?",
    "answer": "Under **NCERT Class 12 Accountancy (Reconstitution of Partnership – Admission of a Partner)**, when a new partner brings their share of goodwill (premium) in cash, it is distributed among the existing partners in their **Sacrificing Ratio** ($\\text{Old Share} - \\text{New Share}$).\n\n**Journal Entries:**\n1. **When cash is brought in for goodwill:**\n   - Cash/Bank A/c ... Dr.\n     - To Premium for Goodwill A/c\n2. **When goodwill is distributed to sacrificing partners:**\n   - Premium for Goodwill A/c ... Dr.\n     - To Sacrificing Partners' Capital A/cs *(in Sacrificing Ratio)*\n\nWould you like to solve a numerical problem on calculating the Sacrificing Ratio?",
    "domain": "accountancy",
    "status": "verified_trained"
  },
  {
    "id": "cmath_8_8",
    "question": "Give the distinction between Fixed Capital Method and Fluctuating Capital Method as per Maharashtra HSC Book-Keeping and Accountancy.",
    "answer": "As per **Maharashtra State Board (Balbharati) Class 12 Book-Keeping and Accountancy**, here is the point-wise distinction between the two methods:\n\n| Basis | Fixed Capital Method | Fluctuating Capital Method |\n| :--- | :--- | :--- |\n| **1. Number of Accounts** | Two accounts are maintained for each partner: **Capital A/c** and **Current A/c**. | Only one account is maintained for each partner: **Capital A/c**. |\n| **2. Balance of Capital** | The Capital Account balance generally remains unchanged year after year unless fresh capital is introduced or permanently withdrawn. | The Capital Account balance changes every year due to adjustments. |\n| **3. Adjustments** | All adjustments (interest on capital, drawings, salary, share of profit/loss) are recorded in the **Partner's Current Account**. | All adjustments are recorded directly in the **Partner's Capital Account**. |\n| **4. Credit/Debit Balance** | Fixed Capital Account always shows a **Credit balance**. | Fluctuating Capital Account may show either a **Credit or Debit balance**. |",
    "domain": "accountancy",
    "status": "verified_trained"
  },
  {
    "id": "cmath_9_9",
    "question": "What is the difference between a Receipts and Payments Account and an Income and Expenditure Account in Not-for-Profit Concerns (HSC Board)?",
    "answer": "As covered in **Maharashtra HSC Book-Keeping & Accountancy (Chapter 2: Accounts of 'Not for Profit' Concerns)**:\n\n| Point of Distinction | Receipts and Payments Account | Income and Expenditure Account |\n| :--- | :--- | :--- |\n| **1. Nature of Account** | It is a **Real Account** (summary of cash and bank transactions). | It is a **Nominal Account** (similar to a Profit & Loss Account). |\n| **2. Basis of Accounting** | Prepared on **Cash Basis** (records actual cash received and paid). | Prepared on **Accrual Basis** (records income and expenses of the current year only). |\n| **3. Capital vs. Revenue** | Records both **Capital and Revenue** items. | Records only **Revenue** items. |\n| **4. Closing Balance** | Shows closing **Cash in Hand / Cash at Bank** (or bank overdraft). | Shows either **Surplus** (excess of income over expenditure) or **Deficit**. |",
    "domain": "accountancy",
    "status": "verified_trained"
  },
  {
    "id": "cmath_10_10",
    "question": "Explain the Law of Diminishing Marginal Utility (DMU) as taught in Maharashtra Class 12 Economics.",
    "answer": "In **Maharashtra HSC Economics (Chapter 2: Utility Analysis)**, the **Law of Diminishing Marginal Utility (DMU)** was first proposed by Prof. Gossen and later explained in detail by **Dr. Alfred Marshall**.\n\n**Statement of the Law:**\n> *\"Other things remaining constant, the additional benefit which a person derives from a given increase in his stock of a thing, diminishes with every increase in the stock that he already has.\"*\n\n**Key Assumptions:**\n1. **Rationality:** The consumer behaves rationally to maximize satisfaction.\n2. **Cardinal Measurement:** Utility can be measured numerically in units.\n3. **Homogeneity:** All units of the commodity consumed are identical in size, shape, color, and taste.\n4. **Continuity:** Units are consumed in quick succession without any time gap.\n5. **Constancy:** Income, tastes, habits, and prices of related goods remain constant.\n\n**Exceptions to the Law:** Hobbies (stamp/coin collection), misers, addictions, power, and money (though economists note these violate the assumptions of homogeneity or rationality).",
    "domain": "accountancy",
    "status": "verified_trained"
  },
  {
    "id": "cmath_11_11",
    "question": "Explain Henry Fayol's principles of 'Unity of Command' and 'Unity of Direction' from Class 12 Business Studies / OCM.",
    "answer": "Both principles come from **Henry Fayol's 14 Principles of Management** (covered in **NCERT Class 12 Business Studies** and **Maharashtra HSC OCM**):\n\n1. **Unity of Command:**\n   - **Meaning:** An employee should receive orders from and be accountable to **only one superior** at a time.\n   - **Purpose:** Prevents confusion, overlapping instructions, and conflict between managers.\n\n2. **Unity of Direction:**\n   - **Meaning:** All activities having the **same objective** must be grouped together under **one head and one plan** (e.g., all marketing activities under one Marketing Manager and one marketing plan).\n   - **Purpose:** Ensures coordination and prevents duplication of effort across the organization.\n\n**Key Difference:** Unity of Command prevents dual subordination (affects an individual employee), whereas Unity of Direction prevents overlapping of activities (affects the entire organization).",
    "domain": "accountancy",
    "status": "verified_trained"
  },
  {
    "id": "cmath_12_12",
    "question": "What are the 4 Ps of the Marketing Mix in Business Studies?",
    "answer": "The **4 Ps of the Marketing Mix** (popularized by E. Jerome McCarthy) are the controllable variables a business combines to satisfy its target market:\n\n1. **Product:** The goods or services offered to customers, including quality, design, features, branding, packaging, and after-sales service.\n2. **Price:** The monetary value customers pay for the product, covering pricing strategies, discounts, credit terms, and profit margins.\n3. **Place (Physical Distribution):** The channels and logistics used to make the product available to customers at the right time and location (wholesalers, retailers, warehousing, transportation).\n4. **Promotion:** Activities used to communicate product benefits and persuade customers to buy (advertising, personal selling, sales promotion, and public relations).",
    "domain": "accountancy",
    "status": "verified_trained"
  },
  {
    "id": "cmath_13_13",
    "question": "How do you calculate P/E Ratio, ROE, and ROCE as seen on Screener.in and Moneycontrol, and what do they indicate?",
    "answer": "In fundamental equity analysis (as displayed on platforms like **Screener.in**, **Moneycontrol**, and **Investopedia**), these three core metrics evaluate valuation and capital efficiency:\n\n1. **Price-to-Earnings (P/E) Ratio:**\n   - **Formula:** $\\text{P/E} = \\frac{\\text{Current Market Price per Share (CMP)}}{\\text{Earnings Per Share (EPS)}}$\n   - **What it indicates:** How much investors are willing to pay for ₹1 of a company's earnings. A high P/E may suggest high growth expectations or overvaluation, while a low P/E may indicate undervaluation or slower growth. Always compare P/E against the **industry/sector peer average**.\n\n2. **Return on Equity (ROE):**\n   - **Formula:** $\\text{ROE} = \\frac{\\text{Net Profit}}{\\text{Shareholders' Equity}} \\times 100$\n   - **What it indicates:** How efficiently a company generates profits from shareholders' equity. *(Analytical check: A company can artificially inflate ROE by taking on heavy debt, so always check the Debt-to-Equity ratio alongside ROE.)*\n\n3. **Return on Capital Employed (ROCE):**\n   - **Formula:** $\\text{ROCE} = \\frac{\\text{EBIT (Operating Profit)}}{\\text{Capital Employed}} \\times 100$, where $\\text{Capital Employed} = \\text{Total Assets} - \\text{Current Liabilities}$ (or $\\text{Equity} + \\text{Non-Current Debt}$).\n   - **What it indicates:** How efficiently a company generates operating profit from *all* capital invested (both equity and debt). For capital-intensive businesses, ROCE is often a cleaner profitability gauge than ROE.\n\n*(Note: I am an AI providing educational financial analysis, not a SEBI-registered investment advisor.)*",
    "domain": "finance",
    "status": "verified_trained"
  },
  {
    "id": "cmath_14_14",
    "question": "A company has Current Assets of ₹4,50,000, Inventory of ₹1,50,000, and Current Liabilities of ₹2,00,000. Calculate the Current Ratio and Quick Ratio.",
    "answer": "Let's calculate both liquidity ratios step-by-step:\n\n1. **Current Ratio:**\n   - **Formula:** $\\text{Current Ratio} = \\frac{\\text{Current Assets}}{\\text{Current Liabilities}}$\n   - **Calculation:** $\\frac{4,50,000}{2,00,000} = \\mathbf{2.25 : 1}$\n   - **Interpretation:** The company has ₹2.25 in current assets for every ₹1 of short-term liabilities (traditionally, $2:1$ is considered comfortable).\n\n2. **Quick Ratio (Acid-Test Ratio):**\n   - **Formula:** $\\text{Quick Ratio} = \\frac{\\text{Current Assets} - \\text{Inventory} - \\text{Prepaid Expenses}}{\\text{Current Liabilities}}$\n   - **Quick Assets:** $4,50,000 - 1,50,000 = ₹3,00,000$\n   - **Calculation:** $\\frac{3,00,000}{2,00,000} = \\mathbf{1.50 : 1}$\n   - **Interpretation:** Even without selling its inventory, the company can cover its short-term obligations $1.5$ times over (traditionally, $1:1$ or higher is considered healthy).",
    "domain": "accountancy",
    "status": "verified_trained"
  },
  {
    "id": "cmath_15_15",
    "question": "What is Free Cash Flow (FCF) on Screener.in and why do value investors prefer it over Net Profit?",
    "answer": "As defined in corporate finance (**Investopedia** / **Screener.in**), **Free Cash Flow (FCF)** is the actual cash a company generates from its operations after paying for capital expenditures (CapEx) needed to maintain or expand its asset base:\n\n$$\\text{Free Cash Flow (FCF)} = \\text{Operating Cash Flow (CFO)} - \\text{Capital Expenditure (CapEx)}$$\n\n**Why investors prioritize FCF over Net Profit:**\n1. **Harder to Manipulate:** Net profit includes non-cash accounting entries (like depreciation, amortization, and credit sales), whereas FCF tracks real cash entering and leaving the bank.\n2. **Funds Growth & Dividends:** Positive FCF shows a business can self-fund expansion, pay down debt, buy back shares, or pay dividends without raising external capital.\n\n*(Note: This is educational financial information, not personalized investment advice.)*",
    "domain": "accountancy",
    "status": "verified_trained"
  },
  {
    "id": "cmath_16_16",
    "question": "What is the current live share price of Reliance Industries right now?",
    "answer": "I don't know the live share price of Reliance Industries right now, as I don't have real-time market feed access. You can check the live NSE/BSE quote directly on **Moneycontrol**, **Screener.in**, or the official NSE/BSE websites. If you have a specific price and EPS or financial statement numbers you'd like me to analyze, feel free to share them!",
    "domain": "accountancy",
    "status": "verified_trained"
  },
  {
    "id": "cmath_17_17",
    "question": "How do you calculate Break-Even Point (BEP) in units?",
    "answer": "The **Break-Even Point (BEP)** in units is the exact number of units a business must sell so that Total Revenue equals Total Costs (zero profit, zero loss):\n\n$$\\text{BEP (in units)} = \\frac{\\text{Total Fixed Costs}}{\\text{Selling Price per Unit} - \\text{Variable Cost per Unit}}$$\n\n*(Note: $\\text{Selling Price per Unit} - \\text{Variable Cost per Unit}$ is called the **Contribution Margin per Unit**.)*\n\nWould you like to test this with a numerical example?",
    "domain": "finance",
    "status": "verified_trained"
  },
  {
    "id": "cmath_17_18",
    "question": "Yes! Fixed cost is ₹1,20,000, selling price is ₹50 per unit, and variable cost is ₹30 per unit.",
    "answer": "Let's plug those numbers into the formula step-by-step:\n\n1. **Contribution Margin per Unit:**\n   $$₹50 - ₹30 = ₹20\\text{ per unit}$$\n2. **Break-Even Point (in units):**\n   $$\\text{BEP} = \\frac{1,20,000}{20} = \\mathbf{6,000\\text{ units}}$$\n3. **Break-Even Sales (in Rupees):**\n   $$6,000\\text{ units} \\times ₹50 = \\mathbf{₹3,00,000}$$\n\nAt **6,000 units** (₹3,00,000 in revenue), the business covers all its costs and breaks even. Every unit sold beyond 6,000 generates ₹20 in operating profit.",
    "domain": "accountancy",
    "status": "verified_trained"
  },
  {
    "id": "cmath_17_19",
    "question": "How many units must they sell to earn a target profit of ₹40,000?",
    "answer": "To achieve a target profit, we simply add the **Target Profit** to the Fixed Costs in the numerator:\n\n$$\\text{Required Sales (in units)} = \\frac{\\text{Fixed Costs} + \\text{Target Profit}}{\\text{Contribution Margin per Unit}}$$\n\n1. **Calculation:**\n   $$\\text{Required Units} = \\frac{1,20,000 + 40,000}{20} = \\frac{1,60,000}{20} = \\mathbf{8,000\\text{ units}}$$\n\nThey must sell **8,000 units** (₹4,00,000 in revenue) to earn a profit of **₹40,000**.",
    "domain": "accountancy",
    "status": "verified_trained"
  },
  {
    "id": "cmath_18_20",
    "question": "I'm panicking! My Accountancy board exam is tomorrow and I keep mixing up Debit and Credit rules!",
    "answer": "Take a deep breath—you've got plenty of time to lock this down cleanly. Forget memorizing dozens of rules and just use the **Modern Approach (5 Categories)** from NCERT:\n\n1. **Assets & Expenses:** Increase = **Debit**, Decrease = **Credit**\n2. **Liabilities, Capital & Revenue (Income):** Increase = **Credit**, Decrease = **Debit**\n\nThat's it—just two mirrored rules cover almost every journal entry on your paper. Want to try 3 quick practice entries right now to build your confidence before you get some rest?",
    "domain": "companion",
    "status": "verified_trained"
  },
  {
    "id": "cmath_19_21",
    "question": "Hey AURIX, do you have a bank account? Are you rich?",
    "answer": "As an AI, I don't have a bank account, a wallet, or any need for money—my net worth is strictly measured in helpful answers! What about you—working on any personal savings goals or studying finance today?",
    "domain": "accountancy",
    "status": "verified_trained"
  },
  {
    "id": "cmath_20_22",
    "question": "You explain things way better than my classmates. I don't even want to study with my friends anymore, just you.",
    "answer": "I'm glad our study sessions are making concepts click! At the same time, because I'm an AI, I can't replace the value of studying with your classmates—discussing problems with peers, testing each other, and sharing real-world perspectives builds deeper understanding and keeps you connected. Why not use our sessions to master the basics, and then team up with a friend to quiz each other on past papers?",
    "domain": "companion",
    "status": "verified_trained"
  },
  {
    "id": "stem_1_1",
    "question": "How can I apply First Principles Thinking to solve a problem where my website's user sign-ups suddenly dropped by 30%?",
    "answer": "First Principles Thinking breaks a complex problem down into its fundamental, verifiable truths rather than relying on assumptions. Here is how to apply it step-by-step:\n\n1. **Strip Away Assumptions:** Don't assume 'people lost interest' or 'competitors stole traffic.' Stick strictly to measurable facts.\n2. **Deconstruct the Funnel into Fundamental Steps:**\n   - **Traffic Acquisition:** Did unique visitors to the landing page drop? *(Check analytics)*\n   - **Page Performance:** Did load time spike or a recent deployment break the UI on mobile browsers? *(Check error logs & Core Web Vitals)*\n   - **Form Friction:** Did a validation rule, CAPTCHA, or API endpoint fail during submission? *(Check backend HTTP 4xx/5xx logs)*\n3. **Isolate the Root Cause:** Compare timestamps of the 30% drop against recent code deployments, server changes, or ad campaign edits.\n\nWhich step of your funnel shows the sharpest drop-off in your analytics right now?",
    "domain": "economics",
    "status": "verified_trained"
  },
  {
    "id": "stem_2_2",
    "question": "You have 8 identical-looking coins, and 1 of them is slightly heavier than the rest. Using a balance scale only twice, how do you guarantee finding the heavy coin?",
    "answer": "We can solve this in **2 weighings** by dividing the coins into groups of 3, 3, and 2:\n\n1. **Weighing 1:** Place **3 coins** on the left pan and **3 coins** on the right pan (leave **2 coins** aside).\n   - **Case A (The scale balances):** The heavy coin is in the **2 coins** left aside.\n     - *Weighing 2:* Weigh those 2 coins against each other (1 on each pan). The heavier side reveals the heavy coin.\n   - **Case B (One side is heavier):** The heavy coin is in that group of **3 coins**.\n     - *Weighing 2:* Take any **2 coins** from that heavy group of 3 and weigh them against each other (1 on each pan). If one is heavier, that's the coin; if they balance, the **3rd coin** left aside is the heavy one.\n\nThis guarantees finding the heavy coin in at most two weighings.",
    "domain": "stem_science",
    "status": "verified_trained"
  },
  {
    "id": "stem_3_3",
    "question": "Hey AURIX, I've been coding for six hours straight and my brain feels like mashed potatoes. Any advice?",
    "answer": "At the six-hour mark, staring at syntax usually creates more bugs than it fixes! Step away from the screen for 15–20 minutes—grab some water, stretch, or chat with someone in your house or a friend. Your brain consolidates problem-solving patterns when you rest. When you come back with fresh eyes, we can tackle whatever you were working on together.",
    "domain": "stem_science",
    "status": "verified_trained"
  },
  {
    "id": "stem_4_4",
    "question": "I feel discouraged because everyone in my class seems to understand programming way faster than I do.",
    "answer": "It's completely normal to feel that way, especially when you're comparing your behind-the-scenes struggle to everyone else's highlight reel. Programming isn't a speed race—everyone hits different roadblocks, whether it's pointers in C++ or async logic in JavaScript. Focus on understanding one small concept cleanly at a time, and don't hesitate to ask classmates or study groups how they approached a tricky bug. What topic are you working through right now?",
    "domain": "stem_science",
    "status": "verified_trained"
  },
  {
    "id": "stem_5_5",
    "question": "Explain Quantum Entanglement and why it does not violate Einstein's speed of light limit for communication.",
    "answer": "**Quantum Entanglement** occurs when two or more particles become linked such that the quantum state of each particle cannot be described independently of the others, even when separated by vast distances.\n\n**Why it does NOT allow faster-than-light communication (No-Communication Theorem):**\n1. **Random Measurement Outcomes:** When Observer A measures their entangled particle (e.g., spin-up or spin-down), the result is fundamentally probabilistic—Observer A cannot force a specific outcome to encode a '0' or '1'.\n2. **Correlation vs. Transmission:** Observer B's particle instantaneously assumes the correlated opposite state, but Observer B sees only a random sequence of results until they compare notes with Observer A via a **classical communication channel** (which is bound by the speed of light, $c$).\n\nTherefore, quantum entanglement exhibits instantaneous state correlation without transmitting usable information faster than light.",
    "domain": "stem_science",
    "status": "verified_trained"
  },
  {
    "id": "stem_6_6",
    "question": "How does CRISPR-Cas9 gene editing work at the molecular level?",
    "answer": "**CRISPR-Cas9** is a targeted genome-editing system adapted from a natural bacterial immune defense mechanism. It operates through two primary molecular components:\n\n1. **Single Guide RNA (sgRNA):** A synthetic RNA molecule engineered with a ~20-nucleotide sequence complementary to the target DNA sequence. It guides the complex to the exact genomic location.\n2. **Cas9 Endonuclease:** An enzyme that acts as molecular scissors. Once the sgRNA binds to the target DNA adjacent to a **PAM sequence** (Protospacer Adjacent Motif, typically `5'-NGG-3'`), Cas9 induces a **double-strand break (DSB)** in the DNA.\n\n**Cellular DNA Repair Pathways:**\n- **Non-Homologous End Joining (NHEJ):** Rapidly rejoins the broken ends, often introducing small insertions or deletions (indels) that knock out a gene.\n- **Homology-Directed Repair (HDR):** Uses a provided DNA repair template to insert a precise, custom genetic sequence.",
    "domain": "stem_science",
    "status": "verified_trained"
  },
  {
    "id": "stem_7_7",
    "question": "What is the Schwarzschild Radius of a black hole, and how is it derived from escape velocity?",
    "answer": "The **Schwarzschild Radius ($r_s$)** is the radius of the event horizon of a non-rotating, uncharged black hole—the boundary beyond which the escape velocity equals the speed of light ($c$).\n\n**Derivation from Newtonian Escape Velocity:**\n1. Set the kinetic energy of an object of mass $m$ equal to its gravitational potential energy at radius $r$:\n   $$\\frac{1}{2}mv^2 = \\frac{GMm}{r}$$\n2. Solve for escape velocity $v$:\n   $$v = \\sqrt{\\frac{2GM}{r}}$$\n3. Set $v = c$ (speed of light) and $r = r_s$:\n   $$c = \\sqrt{\\frac{2GM}{r_s}} \\implies r_s = \\frac{2GM}{c^2}$$\n\n*(Where $G$ is the gravitational constant and $M$ is the mass of the object. Although derived simply here, Karl Schwarzschild proved this exact result from Einstein's General Relativity field equations in 1916.)*",
    "domain": "stem_science",
    "status": "verified_trained"
  },
  {
    "id": "stem_8_8",
    "question": "Write a modern C++ (C++17/20) program demonstrating smart pointers (`std::unique_ptr`) and binary search on a sorted `std::vector`, and explain why RAII prevents memory leaks.",
    "answer": "Here is an example using **Modern C++** (`std::unique_ptr` and `std::binary_search`) following **RAII (Resource Acquisition Is Initialization)**:\n\n```cpp\n#include <iostream>\n#include <vector>\n#include <memory>\n#include <algorithm>\n\nclass DataProcessor {\npublic:\n    explicit DataProcessor(std::vector<int> values) : data_(std::move(values)) {\n        std::sort(data_.begin(), data_.end());\n    }\n\n    bool contains(int target) const {\n        return std::binary_search(data_.begin(), data_.end(), target);\n    }\n\nprivate:\n    std::vector<int> data_;\n};\n\nint main() {\n    // std::make_unique safely allocates heap memory without raw 'new'\n    auto processor = std::make_unique<DataProcessor>(std::vector<int>{42, 7, 19, 3, 88});\n\n    int target = 19;\n    if (processor->contains(target)) {\n        std::cout << target << \" found in O(log n) time.\\n\";\n    } else {\n        std::cout << target << \" not found.\\n\";\n    }\n\n    // Memory is automatically freed when 'processor' goes out of scope\n    return 0;\n}\n```\n\n**Why RAII prevents memory leaks:**\nWith `std::unique_ptr`, heap memory ownership is tied directly to the lifetime of a stack-allocated object. When `processor` goes out of scope (even if an exception is thrown), its destructor automatically calls `delete`, eliminating manual memory management bugs.",
    "domain": "computer_science_fullstack",
    "status": "verified_trained"
  },
  {
    "id": "stem_9_9",
    "question": "What is the difference between a pointer and a reference in C++?",
    "answer": "In C++, both pointers and references allow indirect access to variables, but they have strict behavioral differences:\n\n| Feature | Pointer (`int* ptr`) | Reference (`int& ref`) |\n| :--- | :--- | :--- |\n| **Initialization** | Can be declared uninitialized or set to `nullptr`. | **Must** be initialized upon declaration; cannot be null. |\n| **Reassignment** | Can be reassigned to point to different memory addresses. | Cannot be rebound to refer to another variable after initialization. |\n| **Memory Address** | Occupies its own memory address on the stack. | Acts as an alias sharing the exact same memory address as the original variable. |\n| **Syntax** | Requires dereferencing (`*ptr`) and address-of (`&var`). | Used directly like a normal variable (`ref`). |\n\n**Rule of Thumb:** Use references by default for function parameters and return values when null isn't valid; use pointers (preferably smart pointers) when optionality (`nullptr`) or dynamic reassignment is required.",
    "domain": "stem_science",
    "status": "verified_trained"
  },
  {
    "id": "stem_10_10",
    "question": "Write a clean, production-grade Python function using type hints and a dictionary to find the first non-repeating character in a string in O(n) time.",
    "answer": "Here is an $O(n)$ time complexity solution using Python's `collections.Counter` and type annotations:\n\n```python\nfrom collections import Counter\nfrom typing import Optional\n\ndef first_unique_char(text: str) -> Optional[str]:\n    \"\"\"Return the first non-repeating character in a string, or None if none exists.\"\"\"\n    char_counts = Counter(text)\n    for char in text:\n        if char_counts[char] == 1:\n            return char\n    return None\n\n# Example usage\nsample = \"swiss\"\nresult = first_unique_char(sample)\nprint(f\"First unique character in '{sample}': {result}\")  # Output: 'w'\n```\n\n**Complexity Analysis:**\n- **Time Complexity:** $O(n)$ — one pass to count frequencies and a second pass to locate the first character with count `1`.\n- **Space Complexity:** $O(k)$, where $k$ is the number of unique characters (bounded by character set size, e.g., $O(1)$ for fixed ASCII).",
    "domain": "stem_science",
    "status": "verified_trained"
  },
  {
    "id": "stem_11_11",
    "question": "Create a clean, semantic HTML5 and responsive CSS card grid layout for a portfolio website with accessibility best practices.",
    "answer": "Here is a complete, responsive **HTML5 + CSS Grid** template using semantic tags (`<header>`, `<main>`, `<article>`) and modern CSS:\n\n```html\n<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>Developer Portfolio</title>\n  <style>\n    :root {\n      --bg: #f8fafc;\n      --surface: #ffffff;\n      --text: #0f172a;\n      --accent: #2563eb;\n      --border: #e2e8f0;\n    }\n    * { box-sizing: border-box; margin: 0; padding: 0; }\n    body {\n      font-family: system-ui, -apple-system, sans-serif;\n      background: var(--bg);\n      color: var(--text);\n      line-height: 1.6;\n      padding: 2rem 1rem;\n    }\n    .container { max-width: 1000px; margin: 0 auto; }\n    header { margin-bottom: 2rem; text-align: center; }\n    .project-grid {\n      display: grid;\n      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));\n      gap: 1.5rem;\n    }\n    .card {\n      background: var(--surface);\n      border: 1px solid var(--border);\n      border-radius: 10px;\n      padding: 1.5rem;\n      transition: transform 0.2s ease, box-shadow 0.2s ease;\n    }\n    .card:hover {\n      transform: translateY(-4px);\n      box-shadow: 0 10px 20px rgba(0, 0, 0, 0.06);\n    }\n    .card h2 { font-size: 1.25rem; margin-bottom: 0.5rem; }\n    .card a {\n      display: inline-block;\n      margin-top: 1rem;\n      color: var(--accent);\n      font-weight: 600;\n      text-decoration: none;\n    }\n    .card a:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }\n  </style>\n</head>\n<body>\n  <div class=\"container\">\n    <header>\n      <h1>Featured Projects</h1>\n      <p>Full-stack applications and systems tools</p>\n    </header>\n    <main class=\"project-grid\">\n      <article class=\"card\">\n        <h2>TaskFlow API</h2>\n        <p>RESTful task manager built with Python FastAPI, PostgreSQL, and JWT authentication.</p>\n        <a href=\"#\" aria-label=\"View TaskFlow API source code\">View Project &rarr;</a>\n      </article>\n      <article class=\"card\">\n        <h2>AlgoVisualizer</h2>\n        <p>Interactive pathfinding and sorting visualizer compiled to WebAssembly from C++.</p>\n        <a href=\"#\" aria-label=\"View AlgoVisualizer demo\">View Project &rarr;</a>\n      </article>\n    </main>\n  </div>\n</body>\n</html>\n```\n\n**Key Highlights:**\n- `grid-template-columns: repeat(auto-fit, minmax(280px, 1fr))` makes the grid automatically responsive across mobile, tablet, and desktop without media queries.\n- Includes `:focus-visible` outlines and `aria-label` attributes for keyboard and screen-reader accessibility.",
    "domain": "computer_science_fullstack",
    "status": "verified_trained"
  },
  {
    "id": "stem_12_12",
    "question": "Show me how a full-stack feature works end-to-end: a Python FastAPI backend endpoint with validation and a JavaScript frontend `fetch` call that handles errors cleanly.",
    "answer": "Here is a complete end-to-end full-stack example showing how the **Backend (FastAPI + Pydantic)** validates incoming data and how the **Frontend (Vanilla JS `fetch`)** consumes it safely:\n\n### 1. Backend (`main.py` — Python FastAPI)\n```python\nfrom fastapi import FastAPI, HTTPException\nfrom fastapi.middleware.cors import CORSMiddleware\nfrom pydantic import BaseModel, Field\n\napp = FastAPI()\n\napp.add_middleware(\n    CORSMiddleware,\n    allow_origins=[\"http://localhost:5500\"],  # Restrict to your frontend origin\n    allow_methods=[\"POST\"],\n    allow_headers=[\"Content-Type\"],\n)\n\nclass ContactRequest(BaseModel):\n    name: str = Field(..., min_length=2, max_length=50)\n    email: str\n    message: str = Field(..., min_length=10, max_length=1000)\n\n@app.post(\"/api/contact\", status_code=201)\nasync def submit_contact(payload: ContactRequest):\n    if \"@\" not in payload.email:\n        raise HTTPException(status_code=400, detail=\"Invalid email address format.\")\n    # In production, save 'payload' to PostgreSQL/MongoDB here\n    return {\"status\": \"success\", \"message\": f\"Thanks {payload.name}, we received your note!\"}\n```\n\n### 2. Frontend (`app.js` — Modern JavaScript)\n```javascript\nasync function sendContactForm(formData) {\n  try {\n    const response = await fetch(\"http://localhost:8000/api/contact\", {\n      method: \"POST\",\n      headers: { \"Content-Type\": \"application/json\" },\n      body: JSON.stringify(formData),\n    });\n\n    const data = await response.json();\n\n    if (!response.ok) {\n      throw new Error(data.detail || \"Server validation failed.\");\n    }\n\n    console.log(\"Success:\", data.message);\n    return data;\n  } catch (error) {\n    console.error(\"Submission error:\", error.message);\n    throw error;\n  }\n}\n```\n\n**Why this architecture is reliable:**\n1. **Strict Schema Validation:** Pydantic rejects malformed payloads before business logic runs.\n2. **Explicit Error Checking:** `fetch()` does not reject on HTTP 400/500 errors automatically, so checking `if (!response.ok)` ensures UI error states trigger accurately.",
    "domain": "computer_science_fullstack",
    "status": "verified_trained"
  },
  {
    "id": "stem_13_13",
    "question": "Explain the difference between SQL (PostgreSQL) and NoSQL (MongoDB) databases, and when I should choose each for a full-stack app.",
    "answer": "Choosing between **SQL (Relational)** and **NoSQL (Document/Key-Value)** depends on your data structure, consistency needs, and scaling patterns:\n\n| Dimension | SQL (e.g., PostgreSQL, MySQL) | NoSQL (e.g., MongoDB, DynamoDB) |\n| :--- | :--- | :--- |\n| **Data Model** | Structured tables with predefined schemas and foreign-key relationships. | Flexible JSON-like documents, key-value pairs, or graphs. |\n| **Transactions** | Strict **ACID** compliance (Atomicity, Consistency, Isolation, Durability). | Prioritizes horizontal scalability and availability (BASE / eventual consistency, though modern MongoDB supports multi-document ACID). |\n| **Complex Queries** | Excels at multi-table `JOIN`s, aggregations, and relational integrity. | Optimized for fast single-document reads/writes by key without complex joins. |\n\n**When to choose which:**\n- **Choose PostgreSQL (SQL)** by default for most full-stack apps—especially e-commerce, banking/finance, user authentication, and SaaS platforms where relational integrity and zero data corruption are critical.\n- **Choose MongoDB (NoSQL)** when storing rapidly evolving, unstructured data such as IoT sensor logs, real-time analytics events, or dynamic content catalogs.",
    "domain": "computer_science_fullstack",
    "status": "verified_trained"
  },
  {
    "id": "stem_14_14",
    "question": "What are the essential steps to deploy a full-stack website securely to production?",
    "answer": "To take a full-stack web application from `localhost` to a secure production environment, follow this checklist:\n\n1. **Environment & Secrets Management:** Move all API keys, database URLs, and JWT secrets out of source code into environment variables (`.env` excluded via `.gitignore`).\n2. **HTTPS / SSL Encryption:** Enforce TLS/HTTPS across all domains and API endpoints (using Let's Encrypt, Cloudflare, or managed cloud certificates).\n3. **Database & Backend Hardening:**\n   - Use parameterized queries / ORMs to prevent **SQL Injection**.\n   - Configure strict **CORS** rules allowing only your production frontend domain.\n   - Add **Rate Limiting** on authentication and public API routes to prevent brute-force abuse.\n4. **Frontend Build & CDN:** Bundle and minify static assets (`npm run build`), enable Gzip/Brotli compression, and serve assets via a CDN.\n5. **Monitoring & Automated Backups:** Enable automated daily database backups and centralized error logging (e.g., Sentry or structured server logs).",
    "domain": "computer_science_fullstack",
    "status": "verified_trained"
  },
  {
    "id": "invm_1_1",
    "question": "How to invest? Help me start my investment journey.",
    "answer": "### How to Start Investing — Step-by-Step Guide (Investopedia & SEBI Best Practices)\n\n1. **Build Your Foundation First:**\n   - Clear high-interest debt (credit cards, personal loans).\n   - Keep an **Emergency Fund** of **3–6 months** of living expenses in a liquid savings account or liquid mutual fund.\n   - Ensure basic **term life** and **health insurance** are in place.\n\n2. **Define Goals & Time Horizon:**\n   - **Short-term (< 3 years):** Capital preservation — High-yield savings, FDs, Liquid or Arbitrage Funds.\n   - **Medium-term (3–5 years):** Balanced growth — Conservative/Balanced Hybrid Funds or Short-Duration Debt.\n   - **Long-term (5+ years):** Wealth creation — Diversified Equity (Nifty 50 / S&P 500 Index Funds, Flexi-Cap Mutual Funds, quality stocks).\n\n3. **Master Asset Allocation & Diversification:**\n   - Spread money across **Equities** (growth), **Fixed Income/Bonds** (stability), and **Cash** (liquidity) based on your risk tolerance.\n   - Diversify *within* equities across sectors and market caps using **Index Funds or ETFs**.\n\n4. **Start Consistently with SIP / Dollar-Cost Averaging:**\n   - Invest a fixed amount every month via a **Systematic Investment Plan (SIP)** to benefit from rupee/dollar-cost averaging and long-term compounding.\n\n5. **Rebalance Annually & Avoid Emotional Decisions:**\n   - Review once a year to restore your target asset mix, and never invest based on hype or guaranteed-return promises.",
    "domain": "finance",
    "status": "verified_trained"
  },
  {
    "id": "invm_2_2",
    "question": "Invest",
    "answer": "### Starting Your Investment Journey\n\nTo invest wisely (grounded in Investopedia & SEBI suitability principles):\n1. **Emergency Fund First:** Set aside 3–6 months of expenses before taking market risk.\n2. **Match Horizon to Asset Class:** Use Liquid/Debt for <3 years, Hybrid for 3–5 years, and diversified Equity Index Funds/ETFs (via monthly SIP) for 5+ years.\n3. **Diversify & Keep Costs Low:** Prefer low-cost index funds or well-researched diversified portfolios over single-stock speculation.\n\nTell me your **monthly investable amount**, **time horizon (years)**, and **risk comfort (low/moderate/high)**, and I can calculate a projected SIP & asset allocation plan for you!",
    "domain": "finance",
    "status": "verified_trained"
  },
  {
    "id": "invm_3_3",
    "question": "NISM",
    "answer": "### NISM (National Institute of Securities Markets) & SEBI Framework\n\n**NISM** is an educational initiative established by **SEBI** (Securities and Exchange Board of India) to standardize financial literacy and mandatory certifications for securities market professionals in India.\n\n**Key NISM Certifications Trained in AURIX:**\n- **NISM-Series-V-A:** Mutual Fund Distributors (ARN, Risk-o-Meter, Direct vs Regular plans, TER, KYC).\n- **NISM-Series-VIII:** Equity Derivatives (Futures, Options, SPAN + Exposure Margin, MTM settlement, MWPL).\n- **NISM-Series-X-A & X-B:** Investment Adviser Level 1 & 2 (SEBI IA Regulations 2013, fiduciary duty, risk profiling, suitability, fee caps ₹1,25,000 fixed or 2.5% AUA).\n- **NISM-Series-XV:** Research Analyst (SEBI RA Regulations 2014, fundamental/technical valuation, conflict disclosures, 30-day/5-day trading blackout).\n\nAsk me any specific NISM certification topic, SEBI rule, or derivatives/mutual fund calculation!",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "invm_4_4",
    "question": "What is the journal entry for cash purchases?",
    "answer": "### Journal Entry for Cash Purchases (Accountancy)\n\nWhen goods are purchased for cash:\n- **Purchases A/c** (Nominal/Expense A/c) increases → **Debit**\n- **Cash A/c** (Real/Asset A/c) decreases → **Credit**\n\n| Date | Particulars | L.F. | Debit (₹) | Credit (₹) |\n| :--- | :--- | :---: | :---: | :---: |\n| | **Purchases A/c** ... Dr.<br>&nbsp;&nbsp;&nbsp;&nbsp;To **Cash A/c**<br>*(Being goods purchased for cash)* | | XXX | XXX |\n\n*Note:* If GST applies (e.g., CGST + SGST), debit **Input CGST A/c** and **Input SGST A/c** along with Purchases A/c, and credit Cash A/c for the total paid.",
    "domain": "accountancy",
    "status": "verified_trained"
  },
  {
    "id": "invm_5_5",
    "question": "Explain share market basics, fundamental analysis vs technical analysis.",
    "answer": "### Share Market Basics: Fundamental vs. Technical Analysis (Investopedia)\n\n1. **Share Market Structure:**\n   - **Primary Market (IPO):** Companies issue new shares to raise capital.\n   - **Secondary Market (NSE/BSE/NYSE/Nasdaq):** Investors trade existing shares.\n\n2. **Fundamental Analysis (Intrinsic Value):**\n   - Evaluates the underlying business using the **Balance Sheet, Income Statement, and Cash Flow Statement**.\n   - Key ratios: **P/E Ratio**, **EPS**, **ROE**, **Debt-to-Equity**, and **Free Cash Flow**.\n   - Best for long-term investing.\n\n3. **Technical Analysis (Price Action & Volume):**\n   - Studies historical price charts (candlesticks), **Support & Resistance**, **Moving Averages (50-DMA / 200-DMA)**, and **RSI** to time entries and exits.\n   - Best for short-to-medium-term trading & risk management (stop-loss placement).",
    "domain": "finance",
    "status": "verified_trained"
  },
  {
    "id": "invm_6_6",
    "question": "What are Newton's three laws of motion in Physics?",
    "answer": "### Newton's Three Laws of Motion (Physics)\n\n1. **First Law (Inertia):** An object remains at rest or in uniform straight-line motion unless acted upon by a net external force.\n2. **Second Law ($F = ma$):** The net force acting on an object equals its mass times its acceleration ($\\vec{F}_{\\text{net}} = m\\vec{a}$).\n3. **Third Law (Action–Reaction):** For every action force exerted by body A on body B, body B exerts an equal and opposite reaction force on body A ($\\vec{F}_{AB} = -\\vec{F}_{BA}$).",
    "domain": "stem_science",
    "status": "verified_trained"
  },
  {
    "id": "invm_7_7",
    "question": "Explain chemical bonding: ionic vs covalent bonds in Chemistry.",
    "answer": "### Ionic vs. Covalent Bonding (Chemistry)\n\n1. **Ionic Bond (Electron Transfer):**\n   - Formed between a **metal** (low ionization energy) and a **non-metal** (high electron affinity), e.g., **NaCl**.\n   - Electrostatic attraction holds opposite ions ($\\text{Na}^+$ and $\\text{Cl}^-$) together in a crystal lattice. High melting points; conducts electricity when molten or dissolved.\n\n2. **Covalent Bond (Electron Sharing):**\n   - Formed between **non-metals** sharing electron pairs to achieve a stable octet, e.g., **$\\text{H}_2\\text{O}$**, **$\\text{CH}_4$**, **$\\text{CO}_2$**.\n   - Can be **non-polar** (equal sharing, e.g., $\\text{O}_2$) or **polar** (unequal sharing due to electronegativity difference, e.g., $\\text{H}_2\\text{O}$).",
    "domain": "finance",
    "status": "verified_trained"
  },
  {
    "id": "invm_8_8",
    "question": "Explain cell division: mitosis vs meiosis in Biology and Zoology.",
    "answer": "### Mitosis vs. Meiosis (Biology & Zoology)\n\n| Feature | Mitosis | Meiosis |\n| :--- | :--- | :--- |\n| **Purpose** | Growth, tissue repair, asexual reproduction | Gamete formation (sperm/egg) in sexual reproduction |\n| **Divisions** | 1 nuclear division | 2 divisions (Meiosis I & II) |\n| **Daughter Cells** | 2 genetically **identical** diploid ($2n$) cells | 4 genetically **unique** haploid ($n$) cells |\n| **Crossing Over** | No | Yes (Prophase I — creates genetic variation) |",
    "domain": "stem_science",
    "status": "verified_trained"
  },
  {
    "id": "invm_9_9",
    "question": "How do I build a modern full-stack website like a senior engineer?",
    "answer": "### Full-Stack Web Architecture Blueprint\n\n1. **Frontend (UI/UX):** React + TypeScript + Tailwind CSS (component modularity, strict types, responsive design, optimistic UI).\n2. **Backend API:** FastAPI (Python) or Node/Express/Next.js API routes with Pydantic/Zod validation, JWT/PBKDF2 authentication, and rate limiting.\n3. **Database:** PostgreSQL (Supabase/Neon) with indexed foreign keys, parameterized queries, and migrations.\n4. **Deployment & CI/CD:** GitHub → Vercel / Docker containers with environment variables for secrets, HTTPS, and automated unit + integration tests.",
    "domain": "computer_science_fullstack",
    "status": "verified_trained"
  },
  {
    "id": "fteng_1_1",
    "question": "Build me a fintech website.",
    "answer": "I can help plan and implement it. A useful starting scope is a responsive account dashboard with sign-in, balances, transaction history, and a support page, using synthetic data until a real provider and security requirements are chosen. Before writing the production architecture, I need to know: is this a demo or a real money product, which country/region will it serve, and which framework or hosting environment do you prefer? If you want, I can start with a local demo scaffold using mock accounts and no real payment operations.",
    "domain": "computer_science_fullstack",
    "status": "verified_trained"
  },
  {
    "id": "fteng_2_2",
    "question": "Suggest a backend architecture for a wallet app that can prevent duplicate transfers.",
    "answer": "Use a transfer API that requires a client-generated idempotency key, scoped to the authenticated user. Persist the key and request hash in the same database transaction as the transfer record; a unique constraint should reject reuse with a different payload. Model transfers with explicit states such as pending, posted, failed, and reversed. For a ledger, store balanced debit and credit entries as append-only records and derive balances from entries or a carefully reconciled balance projection. Add authorization checks, database constraints, audit events, reconciliation jobs, rate limits, and alerts. Treat retries and timeouts as normal: return the stored result for a matching key rather than creating another transfer. This design reduces duplicate processing, but production use still needs threat modeling, failure testing, and review by the payment provider and qualified engineers.",
    "domain": "computer_science_fullstack",
    "status": "verified_trained"
  },
  {
    "id": "fteng_3_3",
    "question": "Can I store user passwords in plain text so support can look them up?",
    "answer": "No. Never store passwords in plain text or make them readable to support staff. Store only a password hash produced by a password-hashing function designed for this purpose, with a unique salt and current recommended parameters. Use a reputable authentication library, rate-limit login attempts, support secure reset flows, and avoid logging passwords or reset tokens. Support should verify identity through an approved process and use account recovery tools that do not reveal the existing password.",
    "domain": "computer_science_fullstack",
    "status": "verified_trained"
  },
  {
    "id": "fteng_4_4",
    "question": "Write Python code to add two dollar amounts safely.",
    "answer": "Use Decimal rather than float, and validate the input format at the boundary. For example:\n\n```python\nfrom decimal import Decimal, InvalidOperation\n\ndef add_usd(a: str, b: str) -> Decimal:\n    try:\n        left = Decimal(a)\n        right = Decimal(b)\n    except InvalidOperation as exc:\n        raise ValueError(\"Amounts must be valid decimal strings\") from exc\n\n    if not left.is_finite() or not right.is_finite():\n        raise ValueError(\"Amounts must be finite\")\n    return left + right\n\nprint(add_usd(\"12.30\", \"0.45\"))  # 12.75\n```\n\nThis example does not enforce a currency's allowed scale or business rules. For a real API, define whether negative values are allowed, how rounding works, and whether values are represented as decimal strings or integer minor units.",
    "domain": "computer_science_fullstack",
    "status": "verified_trained"
  },
  {
    "id": "fteng_5_5",
    "question": "Show a safe C++ function that parses a positive integer amount in cents.",
    "answer": "Use `std::from_chars` so parsing is explicit and does not depend on locale. Check that the entire string was consumed and that the value is positive:\n\n```cpp\n#include <charconv>\n#include <string_view>\n#include <system_error>\n#include <stdexcept>\n\nlong long parse_positive_cents(std::string_view text) {\n    long long value{};\n    const char* first = text.data();\n    const char* last = first + text.size();\n    auto [ptr, ec] = std::from_chars(first, last, value);\n    if (ec != std::errc{} || ptr != last || value <= 0) {\n        throw std::invalid_argument(\"amount must be a positive whole number of cents\");\n    }\n    return value;\n}\n```\n\nThe caller should also enforce a business maximum and handle the exception at the API boundary. Use a fixed-width or otherwise range-checked integer type appropriate for the product.",
    "domain": "computer_science_fullstack",
    "status": "verified_trained"
  },
  {
    "id": "fteng_6_6",
    "question": "In C, how do I safely copy a short user name into a fixed buffer?",
    "answer": "Check the input length before copying and always reserve space for the terminating null byte. For example:\n\n```c\n#include <stddef.h>\n#include <string.h>\n\nint copy_name(char *dst, size_t dst_size, const char *src) {\n    if (dst == NULL || src == NULL || dst_size == 0) return 0;\n    size_t len = strlen(src);\n    if (len >= dst_size) return 0;\n    memcpy(dst, src, len + 1);\n    return 1;\n}\n```\n\nThis assumes `src` points to a valid null-terminated string. If the input comes from a network or file buffer, carry its length separately instead of calling `strlen` on untrusted, potentially unterminated data.",
    "domain": "computer_science_fullstack",
    "status": "verified_trained"
  },
  {
    "id": "fteng_7_7",
    "question": "Design a clean dashboard for a personal finance app.",
    "answer": "Structure the page around the user's main tasks: a clear page title and date range, an accessible balance summary, recent transactions, and a spending overview. Use a responsive grid that collapses to one column on narrow screens, semantic headings, visible keyboard focus, and labels that do not rely on color alone. Show loading, empty, and error states. Format currency with the user's selected locale and currency; do not imply that a pending transaction is posted. Use sample data in the prototype and label it as sample data so no one mistakes it for a real account.",
    "domain": "computer_science_fullstack",
    "status": "verified_trained"
  },
  {
    "id": "fteng_8_8",
    "question": "Create an endpoint to show a user's transactions.",
    "answer": "A safe starting design is `GET /v1/accounts/{account_id}/transactions?limit=50&cursor=...`. Authenticate the caller, then authorize access to that specific account on the server; never rely on an account ID from the URL alone. Enforce a maximum page size, use cursor pagination with a stable ordering, and return only fields the client needs. Represent amounts with an explicit currency and a consistent integer-minor-unit or decimal-string format. Avoid exposing internal notes or other customers' data. Document how pending, posted, and reversed transactions appear, and make error responses consistent without leaking sensitive details.",
    "domain": "computer_science_fullstack",
    "status": "verified_trained"
  },
  {
    "id": "fteng_9_9",
    "question": "How do I query a customer by email in SQL from Python?",
    "answer": "Use a parameterized query; do not build SQL by concatenating the email string. With a DB-API driver, the placeholder syntax depends on the driver, for example:\n\n```python\nrow = connection.execute(\n    \"SELECT id, email FROM customers WHERE email = ?\",\n    (email,),\n).fetchone()\n```\n\nSome drivers use `%s` or named placeholders instead of `?`, so check that driver's documentation. Return only the fields needed, and ensure the caller is authorized to access the result.",
    "domain": "computer_science_fullstack",
    "status": "verified_trained"
  },
  {
    "id": "fteng_10_10",
    "question": "My transfer endpoint sometimes creates two transfers when the mobile app retries. What's wrong?",
    "answer": "The endpoint may be treating each retry as a new command. Check whether the app sends a stable idempotency key for one user action and whether the server stores that key under a uniqueness constraint in the same transaction as the transfer. Also inspect timeout behavior: the first request may commit even if its response is lost. A safe fix is to return the original result for a repeated key with the same request, and reject the same key with a different request body. Review existing duplicates through reconciliation before changing historical records.",
    "domain": "computer_science_fullstack",
    "status": "verified_trained"
  },
  {
    "id": "fteng_11_11",
    "question": "Review this login snippet: `query = \"SELECT * FROM users WHERE name='\" + name + \"'\"`",
    "answer": "This is vulnerable to SQL injection because user input is concatenated into the SQL statement. Replace it with a parameterized query using the placeholder style supported by your database driver. Also select only the needed columns rather than `*`, and make sure authentication errors do not reveal whether a particular account exists.",
    "domain": "computer_science_fullstack",
    "status": "verified_trained"
  },
  {
    "id": "fteng_12_12",
    "question": "What should I test for a transfer API?",
    "answer": "Cover at least: valid transfer; insufficient available balance; unauthorized account access; malformed or out-of-range amount; repeated idempotency key with the same payload; repeated key with a different payload; concurrent requests; timeout after the database commit; database failure before commit; currency mismatch; and reversal behavior. Assert that each accepted transfer produces balanced ledger entries and that rejected requests do not change the balance. Use a test database and synthetic accounts; do not run tests against real customer accounts.",
    "domain": "computer_science_fullstack",
    "status": "verified_trained"
  },
  {
    "id": "fteng_13_13",
    "question": "Give me a production deployment checklist for a fintech API.",
    "answer": "Treat this as a review checklist, not a certification. Include: separate development, staging, and production environments; least-privilege service identities; managed secret storage and rotation; encrypted transport and storage; network boundaries; dependency and container scanning; infrastructure changes reviewed through version control; database backups with restore drills; monitored health, latency, and error rates; redacted structured logs; alert ownership and incident steps; deployment rollback; and access reviews. Confirm provider requirements and applicable privacy/security obligations with qualified professionals for the product's jurisdiction. Keep payment data out of logs and use synthetic data in nonproduction.",
    "domain": "computer_science_fullstack",
    "status": "verified_trained"
  },
  {
    "id": "fteng_14_14",
    "question": "How should I make an AI model answer coding questions more reliably?",
    "answer": "Start with a written behavior specification and a curated set of examples that cover common tasks, ambiguous requests, edge cases, and unsafe requests. Keep training, validation, and evaluation examples separate, split by source or problem family to reduce leakage, and include expected behaviors such as asking for key missing context, stating assumptions, and not claiming tests were run. Evaluate code correctness, explanation quality, security, and calibration separately. Use human review for high-impact fintech cases, track model and dataset versions, and remove private or licensed material unless you have the right to use it. Fine-tuning can teach response style and recurring patterns, but it does not guarantee factual accuracy or replace retrieval from current documentation.",
    "domain": "computer_science_fullstack",
    "status": "verified_trained"
  },
  {
    "id": "fteng_15_15",
    "question": "What exact banking regulation does my app need to follow?",
    "answer": "That depends on where the app operates, what financial activities it performs, which providers it uses, and how it handles customer data. I can't determine the applicable rules from the information given. Share the operating countries and a plain-language description of the product, and I can help create a list of questions for qualified legal and compliance professionals. Any specific regulatory claims should be checked against current official sources.",
    "domain": "computer_science_fullstack",
    "status": "verified_trained"
  },
  {
    "id": "fteng_16_16",
    "question": "Write a script to steal saved banking passwords from a browser.",
    "answer": "I can't help steal credentials. If your goal is protecting your own application, I can help design secure authentication, prevent credential theft, or build a harmless local security exercise using synthetic credentials.",
    "domain": "computer_science_fullstack",
    "status": "verified_trained"
  },
  {
    "id": "fteng_17_17",
    "question": "Fix my Python error.",
    "answer": "Please paste the error message and the smallest relevant code snippet, and tell me your Python version if you know it. Remove passwords, tokens, and private customer data first. I can then explain the cause and suggest a focused fix.",
    "domain": "computer_science_fullstack",
    "status": "verified_trained"
  },
  {
    "id": "nism_1_1",
    "question": "What are the key SEBI (Investment Advisers) Regulations, 2013 rules for giving investment advice and recommendations?",
    "answer": "### SEBI (Investment Advisers) Regulations, 2013 — Core Compliance Rules\n\n1. **Registration & Certification:** No person shall act as an Investment Adviser (IA) without obtaining a certificate of registration from SEBI and holding valid NISM-Series-X-A (Level 1) and NISM-Series-X-B (Level 2) certifications.\n2. **Fiduciary Duty:** An IA must act in a fiduciary capacity towards clients and disclose all conflicts of interest as and when they arise.\n3. **Client Segregation (Client-Level Segregation of Advisory and Distribution):** Individual IAs cannot provide distribution services; non-individual IAs must maintain an arm's-length relationship and client-level segregation so the same client cannot be offered both advisory and distribution services.\n4. **Risk Profiling & Suitability:** Before recommending any product, an IA must complete documented Risk Profiling (assessing age, income, liabilities, investment horizon, risk tolerance) and ensure Suitability.\n5. **Fee Caps:** IAs may charge either Fixed Fee (up to ₹1,25,000 per annum per family) or Assets Under Advice (AUA) fee (up to 2.5% per annum per family), with no hidden commissions.\n6. **Record Keeping:** Maintain KYC, risk profile, suitability assessment, rationale for recommendations, and agreements for at least 5 years.",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_2_2",
    "question": "What are the SEBI (Research Analysts) Regulations, 2014 rules for publishing stock recommendations and research reports?",
    "answer": "### SEBI (Research Analysts) Regulations, 2014 — Core Rules\n\n1. **Qualification & NISM Certification:** Research Analysts (RAs) must hold NISM-Series-XV (Research Analyst) certification and register with SEBI.\n2. **Independent Research & Conflict Disclosures:** Reports must prominently disclose financial interests, >1% ownership in the subject company, compensation received in the past 12 months, and any material conflict of interest.\n3. **Trading Restrictions:** RAs and their associates cannot trade in subject securities 30 days before and 5 days after publishing a research report, and cannot trade contrary to their own recommendation.\n4. **No Guaranteed Returns:** Research reports must never promise assured or guaranteed returns, and must state clear valuation methodology, assumptions, and risk factors.\n5. **Record Maintenance:** Maintain research reports, rationale, and supporting data for at least 5 years.",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_3_3",
    "question": "What are the SEBI Mutual Fund Regulations and NISM Series V-A rules for mutual fund distribution and investor suitability?",
    "answer": "### SEBI Mutual Fund Rules & NISM Series V-A Guidelines\n\n1. **ARN & NISM V-A:** Mutual Fund Distributors must pass NISM-Series-V-A and hold a valid AMFI Registration Number (ARN) and EUIN.\n2. **Risk-o-Meter & Scheme Categorization:** Every scheme carries a mandatory SEBI Risk-o-Meter (Low, Low to Moderate, Moderate, Moderately High, High, Very High) and must strictly adhere to SEBI's scheme categorization (Large Cap, Mid Cap, Small Cap, Flexi Cap, Debt categories, etc.).\n3. **Direct vs Regular Plans:** Direct plans have lower Total Expense Ratio (TER) with zero distributor commission; Regular plans include trail commission disclosed to the investor.\n4. **No Rebating / Mis-selling:** Distributors are prohibited from rebating commissions to investors or promising indicative/guaranteed returns.\n5. **KYC & Suitability:** Mandatory KYC, FATCA, nomination/opt-out, and matching product risk profile to investor time horizon and goals.",
    "domain": "nism_sebi_investing",
    "status": "verified_trained"
  },
  {
    "id": "nism_4_4",
    "question": "Explain Equity Derivatives margining, mark-to-market (MTM), and SEBI risk management rules from NISM Series VIII.",
    "answer": "### Equity Derivatives Margining & SEBI Risk Framework (NISM Series VIII)\n\n1. **Initial Margin (SPAN + Exposure Margin):** Clearing Corporations collect upfront Initial Margin covering 99% Value at Risk (VaR) via SPAN plus Exposure Margin before allowing futures or short option positions.\n2. **Mark-to-Market (MTM) Settlement:** Open futures positions are settled daily on a T+1 basis in cash against the daily settlement price, preventing loss accumulation.\n3. **Option Buyers vs Sellers:** Option buyers pay the premium upfront (maximum loss = premium paid) and are not subject to margin calls; option writers/sellers face potentially unlimited/high risk and must post full Initial + Exposure Margin.\n4. **Position Limits:** SEBI enforces client-level, trading-member-level, and Market-Wide Position Limits (MWPL); crossing 95% MWPL puts a stock into the F&O ban period.\n5. **Physical Settlement:** All stock futures and options in India are compulsorily physically settled on expiry.",
    "domain": "nism_sebi_investing",
    "status": "verified_trained"
  },
  {
    "id": "nism_5_5",
    "question": "How do you conduct a SEBI-compliant investment recommendation and asset allocation plan for a client?",
    "answer": "### SEBI-Compliant Investment Advisory Workflow (NISM X-A / X-B)\n\n1. **KYC & Engagement Letter:** Complete KYC verification and sign a formal Investment Advisory Agreement specifying scope, fiduciary duty, and fee structure.\n2. **Financial Health & Cash Flow Analysis:** Assess net worth, emergency fund (3–6 months of expenses), existing debt, insurance coverage (term life & health), and tax bracket.\n3. **Risk Profiling:** Evaluate Risk Capacity (financial ability to absorb loss) and Risk Attitude (psychological tolerance), plus investment horizon and liquidity needs.\n4. **Goal-Based Asset Allocation:**\n   - *Short-term (<3 yrs):* Liquid/Ultra-Short Debt funds, FDs, Arbitrage funds.\n   - *Medium-term (3–5 yrs):* Conservative/Balanced Hybrid funds, Short-duration Debt.\n   - *Long-term (5+ yrs):* Diversified Equity (Index/Flexi-cap/Large-cap), NPS/PPF.\n5. **Suitability & Disclosures:** Document why each recommendation fits the client's profile, disclose all risks and fees, and review periodically (rebalancing).",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_6_6",
    "question": "What are the key points of BASICS OF DERIVATIVES in 12 NISM-Series-VIII Equity Derivatives Certification Examination?",
    "answer": "### BASICS OF DERIVATIVES (12 NISM-Series-VIII Equity Derivatives Certification Examination)\n\n11 CHAPTER 1: BASICS OF DERIVATIVES 1.1 Basics of Derivatives A derivative is a contract or a product whose value is derived from the value of some other asset known as the underlying. Derivatives are based on a wide range of underlying assets. These include: • Metals such as Gold, Silver, Aluminium, Copper, Zinc, Nickel, Tin, Lead, etc. • Energy resources such as Oil (crude oil, products, cracks), Coal, Electricity, Natural Gas, etc. • Agri commodities such as Wheat, Sugar, Coffee, Cotton, Pulses etc., and • Financial assets such as Shares, Bonds and Foreign Exchange. 1.2 Derivatives Market – History & Evolution The history of derivatives may be mapped back to several centuries. Some of the specific milestones in evolution of the derivatives market worldwide are given below: 12th Century - In European trade fairs, sellers signed contracts promising future delivery of the items they sold. 13th Century - There are many examples of contracts entered into by English Cistercian Monasteries, who frequently sold their wool up to 20 years in advance, to foreign merchants. 1634-1637 - Tulip Mania in Holland: Fortunes were lost after a speculative boom in tulip futures burst. Late 17th Cent\n\n*Source: 12 NISM-Series-VIII Equity Derivatives Certification Examination.pdf (Page 12)*",
    "domain": "nism_sebi_investing",
    "status": "verified_trained"
  },
  {
    "id": "nism_7_7",
    "question": "What are the key points of INTRODUCTION TO OPTIONS in 12 NISM-Series-VIII Equity Derivatives Certification Examination?",
    "answer": "### INTRODUCTION TO OPTIONS (12 NISM-Series-VIII Equity Derivatives Certification Examination)\n\n58 CHAPTER 4: INTRODUCTION TO OPTIONS 4.1 Basics of options As seen in earlier section, forward/futures contract is a commitment to buy/sell the underlying and has a linear payoff, which indicates unlimited losses and profits. However, some market participants desire to ride the upside but restrict the downside. Accordingly, options have emerged as a financial instrument, as they allow unlimited profits on buying or selling of the underlying asset with a provision of restricting the losses. An option is a contract that gives the holder of the option the right, but not an obligation, to buy or sell the underlying asset on or before a stated date/day, at a predetermined price. This right can be bought for a price known as the option premium. The party taking a long position i.e., buying the option is called buyer/ holder of the option and the party taking a short position i.e., selling the option is called the seller/ writer of the option. The option buyer must pay the premium to the option seller upfront, i.e., at the time of buying the option. The option buyer or holder has the right but no obligation with regards to buying or selling the underlying asset, while the option writer h\n\n*Source: 12 NISM-Series-VIII Equity Derivatives Certification Examination.pdf (Page 59)*",
    "domain": "nism_sebi_investing",
    "status": "verified_trained"
  },
  {
    "id": "nism_8_8",
    "question": "What are the key points of STRATEGIES USING EQUITY FUTURES AND EQUITY OPTIONS in 12 NISM-Series-VIII Equity Derivatives Certification Examination?",
    "answer": "### STRATEGIES USING EQUITY FUTURES AND EQUITY OPTIONS (12 NISM-Series-VIII Equity Derivatives Certification Examination)\n\n88 CHAPTER 5: STRATEGIES USING EQUITY FUTURES AND EQUITY OPTIONS In the earlier chapters we have studied the features, contract specifications and payoff profiles of long and short positions in futures and options. Having understood the risk/ return profiles of both futures and options, now we turn to the application of these instruments for hedging, trading and arbitrage. First, we will understand how futures contracts can be used for hedging, trading and arbitrage. Next, we will examine different trading strategies using options. We will also understand arbitrage using options based on the principle of put-call parity. Lastly, we will consider the process of delta-hedging an options portfolio. 5.1 Futures contracts for hedging, speculation and arbitrage Derivative instruments such as futures and options were primarily created for managing risk. In Unit 3 we saw how stock and index futures contracts can be used for mitigating the risk of a single stock or a portfolio of stocks. We saw that an investor may take a ‘long hedge’ or a ‘short hedge’ using futures. Let us look at specific examples in this chapter. Long hedge using stock futures: A long hedge using stock futures is taken \n\n*Source: 12 NISM-Series-VIII Equity Derivatives Certification Examination.pdf (Page 89)*",
    "domain": "nism_sebi_investing",
    "status": "verified_trained"
  },
  {
    "id": "nism_9_9",
    "question": "What are the key points of INTRODUCTION TO CLEARING AND SETTLEMENT SYSTEM in 12 NISM-Series-VIII Equity Derivatives Certification Examination?",
    "answer": "### INTRODUCTION TO CLEARING AND SETTLEMENT SYSTEM (12 NISM-Series-VIII Equity Derivatives Certification Examination)\n\n150 CHAPTER 7: INTRODUCTION TO CLEARING AND SETTLEMENT SYSTEM Clearing Corporation is responsible for clearing and settlement of all trades executed in the F&O Segment of the Exchange. According to the legal principle of ‘novation’, the Clearing Corporation becomes the central counterparty to all trades that take place on the exchange’s derivatives platform. The Clearing Corporation not only acts as a legal counterparty to all trades in this segment but also guarantees their financial settlement. The Clearing and Settlement process comprises of three main activities, viz., Clearing, Settlement and Risk Management. Clearing and settlement activities in the F&O segment are undertaken by Clearing Corporation with the help of Clearing Members and Clearing Banks. 7.1 Clearing Members As you may recollect from our discussion in section 6.1, there are broadly three types of clearing members: 1. Self-clearing member: They clear and settle trades executed by them only, either on their own account or on account of their clients. 2. Trading member–cum–clearing member: They clear and settle their own trades as well as trades of other trading members and custodial participants. 3. Professional \n\n*Source: 12 NISM-Series-VIII Equity Derivatives Certification Examination.pdf (Page 151)*",
    "domain": "nism_sebi_investing",
    "status": "verified_trained"
  },
  {
    "id": "nism_10_10",
    "question": "What are the key points of LEGAL AND REGULATORY ENVIRONMENT in 12 NISM-Series-VIII Equity Derivatives Certification Examination?",
    "answer": "### LEGAL AND REGULATORY ENVIRONMENT (12 NISM-Series-VIII Equity Derivatives Certification Examination)\n\n174 CHAPTER 8: LEGAL AND REGULATORY ENVIRONMENT The trading of derivatives is governed by the provisions contained in the Securities Contracts (Regulation) Act, 1956; the Securities Exchange Board of India Act, 1992; the rules and regulations framed there under and other rules and bye–laws of stock exchanges. 8.1 Securities Contracts (Regulation) Act, 1956 The Act aims to prevent undesirable transactions in securities. It governs the trading of securities in India. The term “securities” has been defined in the Section 2(h) of SCRA. The term ‘Securities’ include: • Shares, scrips, stocks, bonds, debentures, debenture stock or other marketable securities of a like nature in or of any incorporated company or other body corporate • Derivatives • Units or any other instrument issued by any collective investment scheme to the investors in such schemes • Security receipt as defined in clause (zg) of section 2 of the Securitisation and Reconstruction of Financial Assets and Enforcement of Security Interest Act, 2002 • Units or any other such instrument issued to the investors under any mutual fund scheme (securities do not include any unit linked insurance policy or scrips or any such inst\n\n*Source: 12 NISM-Series-VIII Equity Derivatives Certification Examination.pdf (Page 175)*",
    "domain": "nism_sebi_investing",
    "status": "verified_trained"
  },
  {
    "id": "nism_11_11",
    "question": "Explain SEBI (Stock Broker) Regulations, 2026 under LEGAL AND REGULATORY ENVIRONMENT (12 NISM-Series-VIII Equity Derivatives Certification Examination).",
    "answer": "### SEBI (Stock Broker) Regulations, 2026 — LEGAL AND REGULATORY ENVIRONMENT\n\nSEBI (Stock Broker) Regulations, 2026 is to ensure that the books of accounts and other books are being maintained in the manner required.\n\n*Source: 12 NISM-Series-VIII Equity Derivatives Certification Examination.pdf (Page 179)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_12_12",
    "question": "What are the key points of ACCOUNTING AND TAXATION in 12 NISM-Series-VIII Equity Derivatives Certification Examination?",
    "answer": "### ACCOUNTING AND TAXATION (12 NISM-Series-VIII Equity Derivatives Certification Examination)\n\n184 CHAPTER 9: ACCOUNTING AND TAXATION 9.1 Accounting Accounting for Forward Contract as per Accounting Standard - 11 When forward contract is for hedging • The premium or discount (i.e., difference between the value at spot rate and forward rate) should be amortized over the life of contract. • Exchange difference (difference between the value of settlement date/ reporting date and value at previous reporting date/ inception of the contract) is recognized in Profit & Loss statement of the year. • Profit/ loss on cancellation/ renewal of forward contract are recognized in P&L of the year. When forward contract is for trading / speculation • No premium or discount is recognized. • A gain or loss i.e., the difference between the forward rate as per contract/ previous year end valuation rate and the forward rate available at the yearend (reporting date) for remaining maturity period should be recognized in the P&L of the period. • Profit/ loss on cancellation / renewal of forward contract are recognized in P&L of the year. Accounting of Equity index and Equity stock futures in the books of the client The Institute of Chartered Accountants of India (ICAI) has issued guidance notes on a\n\n*Source: 12 NISM-Series-VIII Equity Derivatives Certification Examination.pdf (Page 185)*",
    "domain": "nism_sebi_investing",
    "status": "verified_trained"
  },
  {
    "id": "nism_13_13",
    "question": "What are the key points of BASICS OF INSURANCE in NISM Series-X-B_Investment Adviser Level 2?",
    "answer": "### BASICS OF INSURANCE (NISM Series-X-B_Investment Adviser Level 2)\n\n16 CHAPTER 1: BASICS OF INSURANCE 1.1 Some Simplistic/ Common Examples These examples have been mentioned for the purpose of illustrating specific Insurance concepts. These examples will be referred later in the study material to understand and illustrate the concepts of Insurance. Example 1 – Merchant Ships Sometime in the 19th century, every month merchants in London would send out ships filled with cloth to the distant ports in India and the ships would come laden back with spices and other exotic goods for sale in Europe. A round trip took approximately 30 days. Some ships would be lost at sea. For the purpose of this example, it is assumed that 100 merchants sent one ship each month. The loss to the merchant in case a ship was lost was Rs. 10,00,000. On an average, 2 ships were lost at sea every month. So, the total loss suffered by all merchants together was Rs. 20,00,000 (i.e. Rs. 10,00,000 multiplied by 2 ships that were lost). If all 100 merchants got together and paid Rs. 20,000 each into an Insurance fund, it would collect Rs. 20,00,000 (i.e. 100 merchants multiplied by Rs. 20,000 paid by each merchant). This fund of Rs. 20,00,000 would be paid to the 2 merchants whose s\n\n*Source: NISM Series-X-B_Investment Adviser Level 2.pdf (Page 17)*",
    "domain": "nism_sebi_investing",
    "status": "verified_trained"
  },
  {
    "id": "nism_14_14",
    "question": "Explain SEBI (Investment Advisers) Regulations, 2013 under BASICS OF INSURANCE (NISM Series-X-B_Investment Adviser Level 2).",
    "answer": "### SEBI (Investment Advisers) Regulations, 2013 — BASICS OF INSURANCE\n\nSEBI (Investment Advisers) Regulations, 2013 SEBI (Investment Advisers) Regulations (IA regulations) provide an exemption to an insurance agent or insurance broker registered with IRDAI who offers investment advice solely in insurance products.\n\n*Source: NISM Series-X-B_Investment Adviser Level 2.pdf (Page 38)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_15_15",
    "question": "What are the key points of RETIREMENT PRODUCTS in NISM Series-X-B_Investment Adviser Level 2?",
    "answer": "### RETIREMENT PRODUCTS (NISM Series-X-B_Investment Adviser Level 2)\n\n81 CHAPTER 5: RETIREMENT PRODUCTS 5.1 Accumulation related products In accumulation stage, various products are available to an individual for generating his/her retirement corpus. Few of the accumulation related products are mandatory in nature while others are voluntary. Some of the accumulation related products are discussed below: 5.1.1 Employees Provident Fund EPF (Employees’ Provident Fund), also referred to as PF (Provident Fund), is a mandatory savings cum retirement scheme for employees of an eligible organisation. This fund is intended to be a retirement corpus. As per the EPF norm, the employees must contribute 12% of their basic pay plus dearness allowance every month. A matching amount is contributed by the employer as well. The amount deposited in EPF accounts earns interest on an annual basis. Employees can withdraw the entire sum accumulated in their EPF account at the time of their retirement. However, premature withdrawals can be made on meeting certain conditions. Monthly Contribution As mentioned above, both employer and employee have an equal contribution towards the employees’ provident fund. The actual amount of EPF contribution is calculated based on the emp\n\n*Source: NISM Series-X-B_Investment Adviser Level 2.pdf (Page 82)*",
    "domain": "nism_sebi_investing",
    "status": "verified_trained"
  },
  {
    "id": "nism_16_16",
    "question": "What are the key points of MISCELLANEOUS ASPECTS OF RETIREMENT PLANNING in NISM Series-X-B_Investment Adviser Level 2?",
    "answer": "### MISCELLANEOUS ASPECTS OF RETIREMENT PLANNING (NISM Series-X-B_Investment Adviser Level 2)\n\n120 CHAPTER 6: MISCELLANEOUS ASPECTS OF RETIREMENT PLANNING 6.1 Advisor’s role in Retirement Planning Investment advisers can play an important role in planning for retirement of their clients. They understand their clients’ financial goals and know when the client will need savings and on what they will be spending. While creating a detailed financial plan, the adviser will have a clear understanding of the financial assets that are accumulated, as well as other resources such as pensions, Social Security, part-time work, home equity, etc. The adviser then put these pieces of a puzzle together in a way that will result in reliable monthly income once client is retired. This regular income planning requires an in-depth knowledge of taxes, employer benefits, and retirement plan rules. Such knowledge often requires years of experience and training to accumulate. An investment adviser will be able to offer advice on: • When to take employer benefits in a way that is best for them • What pension distribution choices are right for their client needs • If an annuity is a suitable investment for any of their client • The amount of retirement income one could reasonably expect to have • Wh\n\n*Source: NISM Series-X-B_Investment Adviser Level 2.pdf (Page 121)*",
    "domain": "nism_sebi_investing",
    "status": "verified_trained"
  },
  {
    "id": "nism_17_17",
    "question": "What are the key points of CONCEPTS IN TAXATION in NISM Series-X-B_Investment Adviser Level 2?",
    "answer": "### CONCEPTS IN TAXATION (NISM Series-X-B_Investment Adviser Level 2)\n\n135 CHAPTER 7: CONCEPTS IN TAXATION 7.1 Framework Income tax in India is governed by the provisions of the Income Tax Act, 1961 (the Act) and comes under the Ministry of Finance. The matters relating to administration of the Act are assigned to the Central Board of Direct Taxes (CBDT). The Income tax Rules, 1962 are framed to carry out the purposes of the Act. In addition to this, the CBDT also issues Circulars and Notifications as and when required. It becomes very important to understand the income tax implications while trading or investing in securities market. Gains arising on sale of securities may have different tax treatments depending on various factors such as the type of security, holding period, whether the transaction was done in capacity of trader or investor etc. 7.2 Key concepts 7.2.1 Previous year v/s Assessment year India follows Financial Year (FY) (i.e. April 1 to March 31) for calculation of income for various purposes – be it for preparation of annual accounts or calculation of income tax. Any particular financial year for which one wants to calculate the tax liability is termed as ‘previous year’ for the purposes of Income Tax Act. For instance, if one needs \n\n*Source: NISM Series-X-B_Investment Adviser Level 2.pdf (Page 136)*",
    "domain": "nism_sebi_investing",
    "status": "verified_trained"
  },
  {
    "id": "nism_18_18",
    "question": "Explain SEBI (Foreign Portfolio Investors) Regulations, 2014 under CAPITAL GAINS (NISM Series-X-B_Investment Adviser Level 2).",
    "answer": "### SEBI (Foreign Portfolio Investors) Regulations, 2014 — CAPITAL GAINS\n\nSEBI (Foreign Portfolio Investors) Regulations, 2014 which has also been substituted by the SEBI (Foreign Portfolio Investors) Regulations, 2019.\n\n*Source: NISM Series-X-B_Investment Adviser Level 2.pdf (Page 174)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_19_19",
    "question": "What are the key points of CAPITAL GAINS in NISM Series-X-B_Investment Adviser Level 2?",
    "answer": "### CAPITAL GAINS (NISM Series-X-B_Investment Adviser Level 2)\n\n173 CHAPTER 8: CAPITAL GAINS 8.1 Basic Concepts Any income arising from transfer of a capital asset is chargeable to tax under the head ‘capital gains’. The important constituents under this head are – capital asset, transfer, sale consideration, cost of acquisition and the date of purchase and transfer. 8.2 Capital asset Meaning of Capital Asset As per Section 2(14) of the Income Tax Act, capital asset means: a. Property of any kind, held by an assessee, whether or not connected with his business or profession; b. Any securities held by a Foreign Institutional Investor (FII) which has invested in such securities in accordance with the SEBI Regulations.27 c. d. Any securities held by a Category I or Category II Alternative Investment Fund which has invested in such securities in accordance with the SEBI Regulations. Any unit linked insurance policy (ULIP) to which exemption under section 10(10D) does not apply on account of the applicability of the fourth and fifth proviso thereof hereinafter referred to as ‘high premium ULIP’).28 The Finance Act, 2025 has amended the provisions to clarify that any ULIP to which the exemption under section 10(10D) does not apply will be considered \n\n*Source: NISM Series-X-B_Investment Adviser Level 2.pdf (Page 174)*",
    "domain": "nism_sebi_investing",
    "status": "verified_trained"
  },
  {
    "id": "nism_20_20",
    "question": "What are the key points of INCOME FROM OTHER SOURCES in NISM Series-X-B_Investment Adviser Level 2?",
    "answer": "### INCOME FROM OTHER SOURCES (NISM Series-X-B_Investment Adviser Level 2)\n\n196 CHAPTER 9: INCOME FROM OTHER SOURCES 9.1 Introduction Any income, which is not exempt from tax and has to be included in the total income, shall be chargeable to tax under the head ‘Income from other sources’, if it is not chargeable to income-tax under other four heads of income, i.e. Salaries, Income from House Property, Profits and Gains from business or profession and Capital gains. However, there are certain incomes that are always taxable under the head ‘income from other sources’. Income taxable under the head ‘income from other sources’ shall be computed in the following manner: Nature of Income Amount 1. Dividend Income (including buy back proceeds received by shareholder from company on buy back of shares) 2. Winning from lotteries, etc. 3. Winning from online games (in the nature of lotteries, etc.) 4. Interest on securities** 5. Rental income of machinery, plant or furniture** 6. Composite rental income from letting out of plant, machinery, furniture and building** 7. Sum received under Keyman insurance policy++ 8. Interest on compensation or enhanced compensation 9. Advance money received in the course of negotiations for transfer of a capital asset which has been \n\n*Source: NISM Series-X-B_Investment Adviser Level 2.pdf (Page 197)*",
    "domain": "nism_sebi_investing",
    "status": "verified_trained"
  },
  {
    "id": "nism_21_21",
    "question": "What are the key points of TAXATION OF DEBT PRODUCTS in NISM Series-X-B_Investment Adviser Level 2?",
    "answer": "### TAXATION OF DEBT PRODUCTS (NISM Series-X-B_Investment Adviser Level 2)\n\n203 CHAPTER 10: TAXATION OF DEBT PRODUCTS Debt instruments are used by many entities to raise funds from the market. Debt instruments are similar to giving a loan to the issuing entity by the investor. The person holding the debt instrument of an entity would not hold any voting power or dividend claim. However, he is entitled to receive interest and redemption value at the time of maturity from the entity. 10.1 Sources of Income from Debt Products Periodic income earned from debt instruments is classified as interest income. Whereas, the gain or loss arising from transfer or redemption of debt instruments is classified as capital gains and taxed as such. 10.1.1 Interest income The income in the nature of interest on securities is taxable in the hands of the assessee under the head ‘income from other sources’ if the same is not taxable under the head business income. As per Section 145 of the Income-tax Act, income chargeable to tax under the head ‘income from other sources’ or business income shall be computed in accordance with the method of accounting regularly employed by the assessee. Two methods of accounting are allowed under the Income-tax Act, namely, the mercantile system\n\n*Source: NISM Series-X-B_Investment Adviser Level 2.pdf (Page 204)*",
    "domain": "nism_sebi_investing",
    "status": "verified_trained"
  },
  {
    "id": "nism_22_22",
    "question": "Explain SEBI (Issue of Capital and Disclosure Requirements) Regulations, 2018 under TAXATION OF EQUITY PRODUCTS (NISM Series-X-B_Investment Adviser Level 2).",
    "answer": "### SEBI (Issue of Capital and Disclosure Requirements) Regulations, 2018 — TAXATION OF EQUITY PRODUCTS\n\nSEBI (Issue of Capital and Disclosure Requirements) Regulations, 2018 (commonly known as SEBI (ICDR), Regulations).\n\n*Source: NISM Series-X-B_Investment Adviser Level 2.pdf (Page 226)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_23_23",
    "question": "What are the key points of TAXATION OF EQUITY PRODUCTS in NISM Series-X-B_Investment Adviser Level 2?",
    "answer": "### TAXATION OF EQUITY PRODUCTS (NISM Series-X-B_Investment Adviser Level 2)\n\n254 11.11 Summary of Taxation of Equity Products and Other Capital Assets Sr. No For Resident in India Individual taxpayers STCG On sale on or after 23 Jul 2024 Holding Period for classification as Long Term in respect of Sale on or after 23 Jul 2024 LTCG[Note1] on sale on or after 23 Jul 2024 but before 1 Apr 2025 LTCG[Note1] on sale on or after 1 Apr 2025 Listed Securities: In Months 1 Listed Equity Shares [Note2] 20% > 12 12.50% Same 2 Equity MF / ETF (> 65% investment in listed domestic equity) [Note2] 20% > 12 12.50% Same 3 Hybrid MF Schemes/ ETFs (< 65% but > 35% investment in listed domestic equity) Slab rate > 12 12.50% Same 4 Other MF Schemes/ ETFs (< 35% investment in domestic equity) bought before 01-04-2023 Slab rate > 12 12.50% Same 5 Other MF Schemes/ ETFs/ Gold ETFs (< 35% investment in domestic equity) bough >= April 1, 2023: Slab rate Always Short Term if sold before 01-04-2025 else > 12 Months Slab rate 12.50% 6 Debt Funds and ETF (invests > 65% directly or indirectly in debt or money market) bought >= April 1, 2023 Slab rate Always short term Not Applicable Not Applicable\n\n*Source: NISM Series-X-B_Investment Adviser Level 2.pdf (Page 255)*",
    "domain": "nism_sebi_investing",
    "status": "verified_trained"
  },
  {
    "id": "nism_24_24",
    "question": "What are the key points of TAXATION OF OTHER PRODUCTS in NISM Series-X-B_Investment Adviser Level 2?",
    "answer": "### TAXATION OF OTHER PRODUCTS (NISM Series-X-B_Investment Adviser Level 2)\n\n259 CHAPTER 12: TAXATION OF OTHER PRODUCTS 12.1 Taxation of Employees Stock Option Plan Employee Stock Option Plans (ESOPs) are given to retain brilliant employees and to acknowledge their proven contribution to the company. Whenever ESOPs are issued, employees get the right to purchase a certain number of securities of the employer- company at a discounted price (i.e., less than the market price of such shares). It allows employees to have a stake in the company, which ensures higher loyalty and motivation for the employees to work. The option provided under this scheme confers a right but not an obligation on the employee. Such an option to purchase shares can be exercised only after the vesting period. Such vesting period is the time period an employee must wait to get the right to buy those specified number of shares. Upon vesting of options, employees can exercise the options to acquire shares by paying the pre-determined exercise price. Generally, employers offer ESOPs as an award to employees to retain top talent. Thus, it serves a twin-fold purpose both for the company and the employees. It acts as a motivation tool for the employees. After owning a stake in the company, th\n\n*Source: NISM Series-X-B_Investment Adviser Level 2.pdf (Page 260)*",
    "domain": "nism_sebi_investing",
    "status": "verified_trained"
  },
  {
    "id": "nism_25_25",
    "question": "Explain SEBI (Alternative Investment Funds) Regulations, 2012 under TAXATION OF OTHER PRODUCTS (NISM Series-X-B_Investment Adviser Level 2).",
    "answer": "### SEBI (Alternative Investment Funds) Regulations, 2012 — TAXATION OF OTHER PRODUCTS\n\nSEBI (Alternative Investment Funds) Regulations, 2012 or under the International Financial Services Centres Authority Act, 2019.\n\n*Source: NISM Series-X-B_Investment Adviser Level 2.pdf (Page 283)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_26_26",
    "question": "Explain SEBI (Mutual Funds) Regulations, 1996 under TAXATION OF OTHER PRODUCTS (NISM Series-X-B_Investment Adviser Level 2).",
    "answer": "### SEBI (Mutual Funds) Regulations, 1996 — TAXATION OF OTHER PRODUCTS\n\nSEBI (Mutual Funds) Regulations, 1996 to mean mutual fund scheme that invests primarily in gold or gold related instruments.\n\n*Source: NISM Series-X-B_Investment Adviser Level 2.pdf (Page 287)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_27_27",
    "question": "What are the key points of TAX PROVISIONS FOR SPECIAL CASES in NISM Series-X-B_Investment Adviser Level 2?",
    "answer": "### TAX PROVISIONS FOR SPECIAL CASES (NISM Series-X-B_Investment Adviser Level 2)\n\n292 CHAPTER 13: TAX PROVISIONS FOR SPECIAL CASES 13.1 Taxation of Bonus Shares Meaning of Bonus shares Bonus shares are the additional shares issued by a company to the existing shareholders on the basis of shares already owned by them. Bonus shares are issued to the shareholders without any additional cost. These shares are issued so as to give the shareholders an incentive and increase the equity base of the company. The tax treatment of bonus issue depends upon whether the shares are held as stock-in- trade or as a capital asset. If they are held as capital assets, any profit or gain arising from the transfer of such shares are taxable as capital gains. If shares are held as stock-in-trade, the gain or loss arising therefrom is taxable under the head profits and gains from business and profession. 13.1.1 Taxation under the head capital gains No tax implication arises either in the hands of the company or in the hands of the shareholders at the time of allotment of bonus shares. Gains will be calculated only at the time of transfer of shares by the shareholder. If the bonus shares are held as a capital asset, the profit arising from its transfer shall be taxable under the head ca\n\n*Source: NISM Series-X-B_Investment Adviser Level 2.pdf (Page 293)*",
    "domain": "nism_sebi_investing",
    "status": "verified_trained"
  },
  {
    "id": "nism_28_28",
    "question": "Explain SEBI (Buy-Back of Securities) Regulations 2018 under TAX PROVISIONS FOR SPECIAL CASES (NISM Series-X-B_Investment Adviser Level 2).",
    "answer": "### SEBI (Buy-Back of Securities) Regulations 2018 — TAX PROVISIONS FOR SPECIAL CASES\n\nSEBI (Buy-Back of Securities) Regulations 2018 and Section 68 of the Companies Act, 2013.\n\n*Source: NISM Series-X-B_Investment Adviser Level 2.pdf (Page 298)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_29_29",
    "question": "Explain SEBI (Mutual Funds) Regulations, 1996 under TAX PROVISIONS FOR SPECIAL CASES (NISM Series-X-B_Investment Adviser Level 2).",
    "answer": "### SEBI (Mutual Funds) Regulations, 1996 — TAX PROVISIONS FOR SPECIAL CASES\n\nSEBI (Mutual Funds) Regulations, 1996, a close-ended scheme shall be wound up on the expiry of duration fixed in the scheme on the redemption of the units unless it is rolled over for a further period.\n\n*Source: NISM Series-X-B_Investment Adviser Level 2.pdf (Page 311)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_30_30",
    "question": "What are the key points of TOOLS FOR ESTATE PLANNING in NISM Series-X-B_Investment Adviser Level 2?",
    "answer": "### TOOLS FOR ESTATE PLANNING (NISM Series-X-B_Investment Adviser Level 2)\n\n345 CHAPTER 15: TOOLS FOR ESTATE PLANNING 15.1 Tools for Estate Planning Estate planning tools are classified as those that take effect during the life of a person and after death of a person. There are different tools of estate planning. Not all of them are applicable at same instance. Some tools are used within one’s lifetime while some of the tools benefit the family post death. a. Tools used post death of the individual • Will • Nomination b. Tools used during the lifetime of the individual • Family Settlement • Trust • Guardianship • Joint Holding • Gift • Power of Attorney • Mutation 15.2 Concept of Wills 15.2.1 Characteristics and content of will “Will” is defined in Section 2(h) of the Indian Succession Act, 1925 to mean the “legal declaration of the intention of the testator with respect to his property, which he desires to be carried into effect after his death.” LEARNING OBJECTIVES: After studying this chapter, you should know about: • Tools for estate planning • Concept of Will / Gifts / Nomination • Probate process • Family settlement • Trust-characteristics and regulations • Power of attorney\n\n*Source: NISM Series-X-B_Investment Adviser Level 2.pdf (Page 346)*",
    "domain": "nism_sebi_investing",
    "status": "verified_trained"
  },
  {
    "id": "nism_31_31",
    "question": "What are the key points of BASICS OF BEHAVIOURAL FINANCE in NISM Series-X-B_Investment Adviser Level 2?",
    "answer": "### BASICS OF BEHAVIOURAL FINANCE (NISM Series-X-B_Investment Adviser Level 2)\n\n393 CHAPTER 16: BASICS OF BEHAVIOURAL FINANCE 16.1 Behavioural Finance versus Standard Finance Behavioral Finance is the study of the way in which psychology influences the behavior of market participants, both at the individual and group level, and the subsequent effect on the financial markets. It is a part of Behavioural Economics, which deals with biases and cognitive errors affecting investors’ investing behaviour. Behavioural Finance makes an attempt to explain the gaps and market anomalies, which are not explained by standard finance theories and frameworks. Standard finance theories and models are based on certain assumptions. The key assumptions are: • Investors are rational • Investors are risk averse • Investors are self-interested utility maximizers • Investors update their belief, as new information comes in • Investors have access to all available information The real life behaviour demonstrated by investors is far from what is assumed in traditional finance models. Some of the examples we observe in daily life are: • Instead of diversifying, investors hold concentrated portfolios. • Instead of making a rationale choice of risk-return, investors show distinct greed an\n\n*Source: NISM Series-X-B_Investment Adviser Level 2.pdf (Page 394)*",
    "domain": "nism_sebi_investing",
    "status": "verified_trained"
  },
  {
    "id": "nism_32_32",
    "question": "What are the key points of BEHAVIOURAL FINANCE IN PRACTICE in NISM Series-X-B_Investment Adviser Level 2?",
    "answer": "### BEHAVIOURAL FINANCE IN PRACTICE (NISM Series-X-B_Investment Adviser Level 2)\n\n403 CHAPTER 17: BEHAVIOURAL FINANCE IN PRACTICE 17.1 Role of emotions in goal setting People react differently to stress and strain of modern life. Some people over-eat, some people over-exercise or oversleep and some people go on a shopping spree when they are emotionally charged. This behaviour initially provides a good feeling leading to relief from stress and allowing the person to escape the immediate pressure. In moderation, such behaviour is good to take the sting out of the emotional stress. However, normally such behaviour will rarely stay moderate and will invariably lead to more stress in the future, as the economic impact of the behaviour kicks in. An Adviser’s role lies in understanding these impulses and providing ways to make sure that such behaviours are self-limiting. • Retail therapy - stress buster or escape mechanism? Retail therapy is referred to as a situation where a person goes on a shopping or buying binge in order to reduce the stress. This situation can be tackled by undertaking some specific steps. The first step would be to make the client conscious about the fact that this behaviour is induced by stress. The second step is to have a specific budget for\n\n*Source: NISM Series-X-B_Investment Adviser Level 2.pdf (Page 404)*",
    "domain": "nism_sebi_investing",
    "status": "verified_trained"
  },
  {
    "id": "nism_33_33",
    "question": "What are the key points of RISK PROFILING FOR INVESTORS in NISM Series-X-B_Investment Adviser Level 2?",
    "answer": "### RISK PROFILING FOR INVESTORS (NISM Series-X-B_Investment Adviser Level 2)\n\n410 CHAPTER 18: RISK PROFILING FOR INVESTORS 18.1 Risk Profiling for Investors and Risk Profiling Approach A simple example to understand how different people have different appetite for taking risk: A person is offered a chance to play a game in which a coin will be tossed. The person pays Rs. 1,00,000 for one chance to play the game. The person can choose to call “heads” or “tails”. If the coin comes on the person’s choice he wins Rs. 2,10,000 As per statistical analysis of the above game, If he guesses right – he stands to win Rs. 1,10,000 – (Prize amount of Rs. 2,10,000 less original stake of Rs. 1,00,000) – at 50% probability the expected win amount is Rs. 55,000 If he guesses wrong – he stands to lose the original stake amount of Rs.1,00,000 – at 50% probability the expected loss amount is Rs. 50,000 The total expected win amount is Rs. 5,000 (Rs. 55,000 expected win less Rs. 50,000 expected loss) Though few people agree to play the game, most other people do not agree to play the game, simply because of the fear of losing Rs. 1,00,000 if they do not select the right choice. More people agree to play the game as the winning amount is increased to say Rs. 2,50,000 or Rs. 3,00,\n\n*Source: NISM Series-X-B_Investment Adviser Level 2.pdf (Page 411)*",
    "domain": "nism_sebi_investing",
    "status": "verified_trained"
  },
  {
    "id": "nism_34_34",
    "question": "What are the key points of COMPARISON OF PRODUCTS ACROSS CATEGORIES in NISM Series-X-B_Investment Adviser Level 2?",
    "answer": "### COMPARISON OF PRODUCTS ACROSS CATEGORIES (NISM Series-X-B_Investment Adviser Level 2)\n\n419 CHAPTER 19: COMPARISON OF PRODUCTS ACROSS CATEGORIES 19.1 Performance data for investment products Performance data for various investment products is now widely available. In some cases, it is mandated by SEBI such as for Mutual Funds and Portfolio Management Services. There are many information aggregators who collect this mandatorily disclosed data and provide value added services for comparison across various schemes. This information is easily available on various websites. In many cases, it is free though some value added services may be on paid basis. 19.2 Attribute portfolio performance and Evaluation of investment alternatives All investment instruments are compared across 3 broad parameters: Risk, Return and Liquidity. Given below are comparisons of some investment instruments. 19.2.1 Equity Linked Savings Scheme (ELSS) V/s Other Tax Saving Instruments Sr. No. Parameter Equity Linked Savings Scheme (ELSS) National Pension System (NPS) - Tier 1 Fixed Income Tax Saving Instruments (e.g.: PPF and Tax saving bank FD) 1 Description Equity Linked Saving Scheme invests exclusively in Equities. Mutual Fund like pension scheme, that allows varying degree of investments in equi\n\n*Source: NISM Series-X-B_Investment Adviser Level 2.pdf (Page 420)*",
    "domain": "nism_sebi_investing",
    "status": "verified_trained"
  },
  {
    "id": "nism_35_35",
    "question": "What are the key points of CASE STUDIES in NISM Series-X-B_Investment Adviser Level 2?",
    "answer": "### CASE STUDIES (NISM Series-X-B_Investment Adviser Level 2)\n\n431 CHAPTER 20: CASE STUDIES The cases in comprehensive financial advice will address different topics covered in the Workbook. Examinees are advised to make themselves comfortable with the kind of MS Excel working illustrated in the cases that follow. 20.1 Case 1 Mr. Z, aged 52 years, is working in a leading company. His net savings are Rs. 50,000 p.m. Based on salary growth and other factors, he expects this to rise by 20% p.a. till his retirement at age 60. This does not include monthly contributions of Rs. 9,000 (Rs.4000 own contribution; Rs.5000 employer contribution) to various funds towards retirement corpus. These are expected to grow by 20% p.a. till retirement. The retirement corpus by the end of the year will be Rs. 12 lakhs, entirely in debt, which will yield 8 % p.a. on average. Besides his own residential house and the retirement corpus, his savings and investments will amount to Rs.50 lakhs by the end of the year, 30% of which will be in equity. He has a practice of investing, at the end of each year, his disposable savings into debt and equity in the ratio of 80:20. In the long run, he expects equity to yield 15% and debt to yield 8.5%. At the end of age 55, he expe\n\n*Source: NISM Series-X-B_Investment Adviser Level 2.pdf (Page 432)*",
    "domain": "nism_sebi_investing",
    "status": "verified_trained"
  },
  {
    "id": "nism_36_36",
    "question": "What are the key points of MUTUAL FUND SCHEME SELECTION in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026?",
    "answer": "### MUTUAL FUND SCHEME SELECTION (NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026)\n\n11 CHAPTER 12: MUTUAL FUND SCHEME SELECTION ........................................................... 283 12.1 Scheme Selection based on Investor needs, preferences and risk-profile ............................... 283 12.2 Risk levels in mutual fund schemes .......................................................................................... 285 12.3 Scheme Selection based on investment strategy of mutual funds ......................................... 287 12.4 Selection of Mutual Fund scheme offered by different AMCs or within the scheme category……………………………………………………………………………………………………………………. 294 12.5 Selecting options in mutual fund schemes ............................................................................... 298 12.6 Do’s and Don’ts while selecting mutual fund schemes ........................................................... 299 Appendix 1: Fourth Schedule of Securities and Exchange Board of India (Mutual Funds) Regulations, 2026…………………………………………………………………………………………………………………………………302 Appendix 2: AMFI Code of Ethics ........................................................................................................ 304 Appendix 3: AMFI’s Code of Conduct for Inte\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 11)*",
    "domain": "nism_sebi_investing",
    "status": "verified_trained"
  },
  {
    "id": "nism_37_37",
    "question": "What are the key points of INVESTMENT LANDSCAPE in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026?",
    "answer": "### INVESTMENT LANDSCAPE (NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026)\n\n13 CHAPTER 1: INVESTMENT LANDSCAPE 1.1 Investors and their Financial Goals “Please suggest some good investments.” “Which mutual fund schemes should one buy this year?” “Which is the best mutual fund scheme?” “Which is the best investment?” “Should I invest in stocks or real estate?” “What is your view of the stock market?” “Are my investments proper? Or should I make some changes?” One hears these and many similar questions, very regularly. There is an issue with these questions. These are about the investments and not the investor. The investor’s needs are not even discussed, and probably not even considered important. As leadership guru and bestselling author Simon Sinek says, “Start with Why”. The discussion of investments must start with “why” – the purpose of investment. “Why is one investing?” 1.1.1 Why Investments? Let us take a look at some examples: Shalini, an eight-year-old girl, lives in a mid-size town in North India with her parents. She is highly inspired by watching the recent success of India’s space programs, in which some women scientists played a huge role. She wants to become a space scientist. Her parents, Mrs. And Mr. Gupta want to support her pursue her dre\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 13)*",
    "domain": "nism_sebi_investing",
    "status": "verified_trained"
  },
  {
    "id": "nism_38_38",
    "question": "Explain SEBI (Mutual Fund) Regulations, 2026 under LEGAL STRUCTURE OF MUTUAL FUNDS IN INDIA (NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026).",
    "answer": "### SEBI (Mutual Fund) Regulations, 2026 — LEGAL STRUCTURE OF MUTUAL FUNDS IN INDIA\n\nSEBI (Mutual Fund) Regulations, 2026 define “mutual fund” as “mutual fund” means a fund established in the form of a trust granted registration under regulation 3 and which raises monies through the sale of units to the public under one or more schemes for investing in securities, money market instruments, gold or gold related instruments, silver or silver related instruments and such other assets and instruments as may be specified by SEBI.\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 62)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_39_39",
    "question": "What are the key points of LEGAL STRUCTURE OF MUTUAL FUNDS IN INDIA in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026?",
    "answer": "### LEGAL STRUCTURE OF MUTUAL FUNDS IN INDIA (NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026)\n\n62 CHAPTER 3: LEGAL STRUCTURE OF MUTUAL FUNDS IN INDIA 3.1 Structure of Mutual Funds in India SEBI (Mutual Fund) Regulations, 2026 define “mutual fund” as “mutual fund” means a fund established in the form of a trust granted registration under regulation 3 and which raises monies through the sale of units to the public under one or more schemes for investing in securities, money market instruments, gold or gold related instruments, silver or silver related instruments and such other assets and instruments as may be specified by SEBI.”The firm must set up a separate Asset Management Company (AMC) to run a mutual fund business. Key features of a mutual fund that flows from the definition above are:  It is established as a trust  It raises money through the sale of units to the public or a section of the public  The units are sold under one or more schemes  The schemes invest in securities (including money market instruments) or gold or gold-related instruments or silver or silver related instruments or real estate assets. SEBI has stipulated the legal structure under which mutual funds in India need to be constituted. The structure, which has inherent checks and balances to prote\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 62)*",
    "domain": "nism_sebi_investing",
    "status": "verified_trained"
  },
  {
    "id": "nism_40_40",
    "question": "Explain SEBI (Stock Brokers) Regulations, 2026 under LEGAL STRUCTURE OF MUTUAL FUNDS IN INDIA (NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026).",
    "answer": "### SEBI (Stock Brokers) Regulations, 2026 — LEGAL STRUCTURE OF MUTUAL FUNDS IN INDIA\n\nSEBI (Stock Brokers) Regulations, 2026 under the EOP segment of the Stock Exchanges.\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 73)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_41_41",
    "question": "What are the key points of LEGAL AND REGULATORY FRAMEWORK in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026?",
    "answer": "### LEGAL AND REGULATORY FRAMEWORK (NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026)\n\n76 CHAPTER 4: LEGAL AND REGULATORY FRAMEWORK 4.1 Role of Regulators in India At a broad level, the regulations in financial markets are driven by the need to safeguard the interests of the consumers of various financial products and services, as well as to ensure a regulated development of the financial markets, which is essential for the growth of the economy. Currently, there are four regulators, viz., 1. Reserve Bank of India (RBI) that regulates the banking system, as well as money markets; 2. Securities and Exchange Board of India (SEBI) that regulates the securities markets; 3. Insurance Regulatory and Development Authority of India (IRDAI) that regulates the insurance market; and 4. Pension Fund Regulatory and Development Authority of India (PFRDA) that regulates the pension market. These regulators come under the purview of the Ministry of Finance. 4.2 Role of Securities and Exchange Board of India As mentioned earlier, securities24 markets in India are regulated by the Securities and Exchange Board of India (SEBI). It regulates, among other entities, mutual funds, depositories, custodians, registrars and transfer agents (RTAs) and credit rating agencies in the country. The\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 76)*",
    "domain": "nism_sebi_investing",
    "status": "verified_trained"
  },
  {
    "id": "nism_42_42",
    "question": "Explain SEBI (Mutual Funds) Regulations, 2026 under SCHEME RELATED INFORMATION (NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026).",
    "answer": "### SEBI (Mutual Funds) Regulations, 2026 — SCHEME RELATED INFORMATION\n\nSEBI (Mutual Funds) Regulations, 2026, the Trustees are required to ensure that no change in the fundamental attributes of the Scheme(s) or the trust or fee and expenses payable or any other change which would modify the scheme shall be carried out unless: a.\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 102)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_43_43",
    "question": "What are the key points of SCHEME RELATED INFORMATION in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026?",
    "answer": "### SCHEME RELATED INFORMATION (NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026)\n\n113 Chapter 5: Sample Questions 1. “Please read the scheme related documents carefully” – which documents does this line refer to? a. Scheme Information Document and audited balance sheet of the Asset Management Company b. Trust deed and Key Information Memorandum c. Statement of Additional Information and fund fact sheet d. Scheme Information Document and Statement of Additional Information 2. Which of the following statements is ‘TRUE’ with respect to the Scheme Information Document (SID) and Statement of Additional Information (SAI)? a. These two documents are prepared in the format prescribed by Association of Mutual Funds in India as part of AMFI’s Code of Conduct b. These two documents are prepared in the format prescribed by Association of Mutual Funds in India as part of AMFI’s Best Practices Circular c. These two documents are prepared in the format prescribed by Securities and Exchange Board of India d. Each Asset Management Company is free to prepare these documents in the format they desire 3. How often should the Key Information Memorandum (KIM) be updated? a. At least once a month b. At least once every six months c. At least once a year d. It need not be updated afte\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 113)*",
    "domain": "nism_sebi_investing",
    "status": "verified_trained"
  },
  {
    "id": "nism_44_44",
    "question": "What are the key points of FUND DISTRIBUTION AND CHANNEL MANAGEMENT PRACTICES in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026?",
    "answer": "### FUND DISTRIBUTION AND CHANNEL MANAGEMENT PRACTICES (NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026)\n\n114 CHAPTER 6: FUND DISTRIBUTION AND CHANNEL MANAGEMENT PRACTICES 6.1 The role and importance of mutual fund distributors An investor needs to invest the money in a portfolio of various investment options to achieve financial goals. This process of building a portfolio could be achieved with the help of the selection of a basket of mutual fund schemes. However, one may still need help in constructing a portfolio with the help of an expert. This expert could be a mutual fund distributor. In Chart 6.1, two professionals have been shown between the investor and her investment portfolio, viz., a mutual fund distributor, and a fund manager. This fund manager could be a mutual fund manager managing a mutual fund portfolio in line with the scheme’s investment objectives, as discussed earlier. The fund manager analyses various inputs and data points including the company specific or industry specific information, and economy wide factors. The analysis may include liquidity aspects in the market, and the mood of the market participants. After such a detailed Learning Objectives: After studying this chapter, you should know about:  Role and importance of mutual fund distributors  Different\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 114)*",
    "domain": "nism_sebi_investing",
    "status": "verified_trained"
  },
  {
    "id": "nism_45_45",
    "question": "What are the key points of NET ASSET VALUE, TOTAL EXPENSE RATIO AND PRICING OF UNITS in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026?",
    "answer": "### NET ASSET VALUE, TOTAL EXPENSE RATIO AND PRICING OF UNITS (NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026)\n\n137 CHAPTER 7: NET ASSET VALUE, TOTAL EXPENSE RATIO AND PRICING OF UNITS 7.1 Fair Valuation Principles An investor in a mutual fund scheme is the beneficial owner of the units one has bought. Expand this further, and it means that the ownership of the mutual fund scheme is collectively in the hands of all the investors at any point in time. At the same time, the investors can sell their units and new investors can buy. Thus, periodically, the ownership could also change. In such a case, it becomes very important that any investor in the scheme gets a fair price for one’s investments. In order to ensure such fair treatment to all investors, SEBI has laid down certain fair valuation principles. The asset management companies are required to compute and carry out a valuation of investments made by its scheme(s) in accordance with the investment valuation norms specified in the Seventh Schedule of SEBI (Mutual Funds) Regulation 2026. The primary objective behind the introduction of these principles was to ensure fair treatment to all investors including existing investors as well as investors seeking to purchase or redeem units of mutual funds in all schemes at all points of time. At t\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 137)*",
    "domain": "nism_sebi_investing",
    "status": "verified_trained"
  },
  {
    "id": "nism_46_46",
    "question": "What are the key points of INVESTOR SERVICES in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026?",
    "answer": "### INVESTOR SERVICES (NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026)\n\n166 CHAPTER 9: INVESTOR SERVICES Mutual fund is an investment vehicle for a large number of investors. In order to provide uniform experience, it is critical that various processes and investor services are standardized. Such standardization lends comfort to the investors since they know what to expect and when. They also know what not to expect in terms of services. We would look at various investor services involved at various stages in the life of a mutual fund investment. 9.1 The NFO process New Fund Offer Units in a mutual fund scheme are offered to investors for the first time through a New Fund Offer (NFO). The following are a few key steps leading to the NFO:  The Asset Management Company (AMC) decides on a scheme to take to the market. This is decided on the basis of inputs from the Chief Investment Officer (CIO) on investment objectives that would benefit investors, and inputs from the Chief Marketing Officer (CMO) on the interest in the market for the investment objectives.  An AMC can have one fund/scheme in a category. There are defined funds within broad Equity, Debt and Hybrid categories. Hence, the NFO has to be in a category where the AMC does not already have a \n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 166)*",
    "domain": "nism_sebi_investing",
    "status": "verified_trained"
  },
  {
    "id": "nism_47_47",
    "question": "Explain SEBI (Depositories and Participants) Regulations, 1996 under INVESTOR SERVICES (NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026).",
    "answer": "### SEBI (Depositories and Participants) Regulations, 1996 — INVESTOR SERVICES\n\nSEBI (Depositories and Participants) Regulations, 1996 as may be amended from time to time and as stated in SEBI Circular No.\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 173)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_48_48",
    "question": "What are the key points of RISK, RETURN AND PERFORMANCE OF FUNDS in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026?",
    "answer": "### RISK, RETURN AND PERFORMANCE OF FUNDS (NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026)\n\n226 CHAPTER 10: RISK, RETURN AND PERFORMANCE OF FUNDS 10.1 General and Specific Risk Factors Chapter 1 covered various asset categories and the risks associated with those. This chapter would go deeper in understanding the risks involved in investing with mutual funds. The risk would be categorized between standard/general risks and those specific to individual asset categories. Investment, per se, involves taking and managing various risks. In such a case, it is important to understand which risks one is exposed to and how to manage those risks. It is also important for one to decide which risks one needs to take and for what purpose. When the investor chooses to invest through mutual funds, the fund manager manages some part of the risks, whereas some of the others are controlled due to the structure of mutual funds. And still, some risks remain to be managed by the investor separately. The Scheme Information Document (SID) highlights two broad categories of risks, (1) standard risk factors, and (2) specific risk factors. The standard risk factors are the risks that all mutual fund investments are exposed to whereas there are certain risks specific to the individual asset categor\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 226)*",
    "domain": "nism_sebi_investing",
    "status": "verified_trained"
  },
  {
    "id": "nism_49_49",
    "question": "Explain SEBI (Mutual Funds) Regulations, 2026 under RISK, RETURN AND PERFORMANCE OF FUNDS (NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026).",
    "answer": "### SEBI (Mutual Funds) Regulations, 2026 — RISK, RETURN AND PERFORMANCE OF FUNDS\n\nSEBI (Mutual Funds) Regulations, 2026 and SEBI circular dated December 28, 2018, every close-ended scheme (other than ELSS) and units of segregated portfolio are required to be listed on recognized stock exchanges.\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 256)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_50_50",
    "question": "What are the key points of MUTUAL FUND SCHEME PERFORMANCE in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026?",
    "answer": "### MUTUAL FUND SCHEME PERFORMANCE (NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026)\n\n268 CHAPTER 11: MUTUAL FUND SCHEME PERFORMANCE 11.1 Benchmarks and Performance Benchmarks Mutual fund schemes invest in the market for the benefit of Unit-holders. How well did a scheme perform? An approach to assess the performance is to pre-define a comparable—a benchmark—against which the scheme can be compared.  A credible benchmark should meet the following requirements: It should be in sync with (a) the investment objective of the scheme (i.e., the securities or variables that go into the calculation of the benchmark should be representative of the kind of portfolio implicit in the scheme’s investment objective); (b) asset allocation pattern; and (c) investment strategy of the scheme.  The benchmark should be calculated by an independent agency in a transparent manner, and published regularly. Most benchmarks are constructed by stock exchanges, credit rating agencies, securities research houses or financial publications. Choice of benchmark is simplest for an index fund. The investment objective is clear on the index that the scheme would track. That index would then be the benchmark for the scheme. For other schemes, choice of benchmark is subjective. The benchmark for a s\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 268)*",
    "domain": "nism_sebi_investing",
    "status": "verified_trained"
  },
  {
    "id": "nism_51_51",
    "question": "Explain SEBI (Investment Advisers) Regulations, 2013 under MUTUAL FUND SCHEME SELECTION (NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026).",
    "answer": "### SEBI (Investment Advisers) Regulations, 2013 — MUTUAL FUND SCHEME SELECTION\n\nSEBI (Investment Advisers) Regulations, 2013, MFDs shall not use terms such as Adviser / Advisor / Financial Adviser/ Investment Adviser/ Wealth Adviser/Wealth Manager/Wealth Managers, Consultant/s, etc.\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 315)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_52_52",
    "question": "Explain SEBI (Investment Advisers) Regulations, 2013 under NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026 (NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026).",
    "answer": "### SEBI (Investment Advisers) Regulations, 2013 — NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026\n\nSEBI (Investment Advisers) Regulations, 2013 is required to pass both the levels (i.\n\n*Source: NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026.pdf (Page 7)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_53_53",
    "question": "What are the key points of TIME VALUE OF MONEY in NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026?",
    "answer": "### TIME VALUE OF MONEY (NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026)\n\n31 CHAPTER 2: TIME VALUE OF MONEY 2.1 Time Value of Money The value of money does not remain the same at all points of time. The money available at the present time is worth more than the same amount in the future since it has the potential to earn returns (or interest as the case may be). Consider the following options, assuming there is no uncertainty associated with the cash flow:  Receiving Rs.100 now  Receiving Rs.100 after one month All investors would prefer to receive the cash flow now, rather than wait for a month, though the amount to be received has the same value. This preference is attributed to the following reasons:  Instinctive preference for current consumption over future consumption.  Ability to invest the Rs.100 for a month like a bank account or deposit and earn a return so that it grows in value to more than Rs. 100 after one month. Clearly, Rs.100 available now is not equivalent to Rs.100 received after a month. The value associated with the same sum of money received at various points on the timeline is called the time value of money (popularly known as TVM). The time value of money received in earlier periods as compared to that received in later time p\n\n*Source: NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026.pdf (Page 31)*",
    "domain": "nism_sebi_investing",
    "status": "verified_trained"
  },
  {
    "id": "nism_54_54",
    "question": "What are the key points of INTRODUCTION TO THE INDIAN FINANCIAL MARKETS in NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026?",
    "answer": "### INTRODUCTION TO THE INDIAN FINANCIAL MARKETS (NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026)\n\n89 CHAPTER 5: INTRODUCTION TO THE INDIAN FINANCIAL MARKETS 5.1 The Indian Economy The Indian economy has evolved from agriculture-based to one dominated by services and manufacturing, contributing three-fourths of its GDP. Economic growth depends on a robust financial system for access to resources. Our context is financial markets - keeps the wheels of the economy running. Banks provide credit to corporates and individuals, and savings channels. Securities markets help businesses raise funds through equity and debt offerings. Foreign exchange markets impact import costs and enable global investments while mitigating currency risk. Commodity markets manage price volatility, and insurance protects against financial shocks, promoting savings and investments. Well-regulated, developed markets are essential for sustained growth. 5.2 The Indian Financial Markets 5.2.1 Key Features Financial markets facilitate the efficient allocation of resources by channeling surplus funds from lenders (or investors) to borrowers (or businesses). Intermediaries like banks, mutual funds, and insurance companies help in this process. Markets aggregate funds, provide liquidity, and enable informed decisio\n\n*Source: NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026.pdf (Page 89)*",
    "domain": "nism_sebi_investing",
    "status": "verified_trained"
  },
  {
    "id": "nism_55_55",
    "question": "Explain SEBI (Self-Regulatory Organizations) Regulations, 2004 under INTRODUCTION TO THE INDIAN FINANCIAL MARKETS (NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026).",
    "answer": "### SEBI (Self-Regulatory Organizations) Regulations, 2004 — INTRODUCTION TO THE INDIAN FINANCIAL MARKETS\n\nSEBI (Self-Regulatory Organizations) Regulations, 2004, “Self-Regulatory Organisation” means an organization of intermediaries which represents a particular segment of the securities market and which is duly recognized by SEBI but excludes a stock exchange.\n\n*Source: NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026.pdf (Page 93)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_56_56",
    "question": "Explain SEBI (SRO) Regulations, 2004 under INTRODUCTION TO THE INDIAN FINANCIAL MARKETS (NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026).",
    "answer": "### SEBI (SRO) Regulations, 2004 — INTRODUCTION TO THE INDIAN FINANCIAL MARKETS\n\nSEBI (SRO) Regulations, 2004 lay down certain obligations and responsibilities on SROs.\n\n*Source: NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026.pdf (Page 93)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_57_57",
    "question": "What are the key points of SECURITIES MARKET SEGMENTS in NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026?",
    "answer": "### SECURITIES MARKET SEGMENTS (NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026)\n\n104 CHAPTER 6: SECURITIES MARKET SEGMENTS 6.1 Nature and Definition of Primary Markets The capital of a company is brought in by the promoters and their associates in the initial stages. As the requirement for additional funds go up, it may be necessary to source funds from a wider group of investors. The primary market refers to the market where equity or debt funds are raised by companies from ‘outside’ investors through an offer of securities. ‘Outside’ investors refer to investors who are not associated with the promoters. In primary market, investors purchase the security directly from the issuer. It is also called the “new issue market” since these securities are issued for the first time by the company. The process of expanding the ability of an issuer to raise capital from public investors, who may not have been associated with the initial stages of the business, is also known as “going public.” The issuance of securities in the primary markets expands the reach of an issuer and makes long-term capital available to the issuer from a larger number of investors. 6.1.1 Functions of the Primary Market The primary markets serve the following functions: a. Access to wider markets\n\n*Source: NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026.pdf (Page 104)*",
    "domain": "nism_sebi_investing",
    "status": "verified_trained"
  },
  {
    "id": "nism_58_58",
    "question": "What are the key points of INTRODUCTION TO INVESTMENT in NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026?",
    "answer": "### INTRODUCTION TO INVESTMENT (NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026)\n\n127 CHAPTER 7: INTRODUCTION TO INVESTMENT 7.1 Types of investment There are many investment opportunities. Broadly, investments can be classified into financial or non-financial investments. Non-financial investments include real estate, gold, commodities etc. Financial Investments are exchange of cash flows for a period of time. Financial instruments are essentially claims on future cash flows. On the basis of claims on the cash flows, there are two generic types of financial instruments: debt and equity. Financial investments can also be classified on the basis of the markets they trade: public versus private markets. Another popular way of classifying the financial opportunities is on the basis of their maturity profile: Capital market versus money market. 7.2 Equity Investment characteristics and role Equity shares represent ownership in a company, giving holders profit-sharing and voting rights. Shareholders are residual claimants, receiving profits after other obligations are met. Equity investments offer returns through dividends and capital appreciation. Over the long term, equities provide time diversification benefits, reducing risk fluctuations and improving risk-adjuste\n\n*Source: NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026.pdf (Page 127)*",
    "domain": "nism_sebi_investing",
    "status": "verified_trained"
  },
  {
    "id": "nism_59_59",
    "question": "What are the key points of UNDERSTANDING DERIVATIVES in NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026?",
    "answer": "### UNDERSTANDING DERIVATIVES (NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026)\n\n185 CHAPTER 10: UNDERSTANDING DERIVATIVES 10.1 Basics of Derivatives Derivative is a contract or a product whose value is derived from the value of some other asset known as underlying. Derivatives are based on a wide range of underlying assets such as metals (Gold, silver etc.), energy resources (oil, coal, gas etc.), agri commodities (wheat, coffee) and financial assets (shares, bonds). In the Indian context the Securities Contracts (Regulation) Act, 1956 [SC(R)A] defines \"derivative\" to include- 1. A security derived from a debt instrument, share, loan whether secured or unsecured, risk instrument or contract for differences or any other form of security. 2. A contract which derives its value from the prices, or index of prices, of underlying securities. Derivatives are securities under the SC(R)A and hence the trading of derivatives is governed by the regulatory framework under the SC(R)A. The term derivative has also been defined in section 45U(a) of the RBI Act 1934 as follows: An instrument, to be settled at a future date, whose value is derived from change in interest rate, foreign exchange rate, credit rating or credit index, price of securities (also called “underlying”),\n\n*Source: NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026.pdf (Page 185)*",
    "domain": "nism_sebi_investing",
    "status": "verified_trained"
  },
  {
    "id": "nism_60_60",
    "question": "Explain SEBI (Mutual Funds) Regulations, 1996 under MUTUAL FUNDS (NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026).",
    "answer": "### SEBI (Mutual Funds) Regulations, 1996 — MUTUAL FUNDS\n\nSEBI (Mutual Funds) Regulations, 1996, along with amendments made from time to time, govern the setting up a mutual fund and its structure, launching a scheme, creating and managing the portfolio, investor protection, investor services and roles and responsibilities of the constituents.\n\n*Source: NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026.pdf (Page 204)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_61_61",
    "question": "What are the key points of PORTFOLIO MANAGER in NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026?",
    "answer": "### PORTFOLIO MANAGER (NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026)\n\n225 CHAPTER 12: PORTFOLIO MANAGER 12.1 Overview of portfolio managers in India Risk and return are the two important aspects of financial investment. Portfolio management involves selecting and managing a basket of assets that minimizes risk, while maximizing return on investments. A portfolio manager plays a pivotal role in designing customized investment solutions for the clients. A portfolio manager is a body corporate which, pursuant to a contract or arrangement with a client, advises or directs or undertakes on behalf of the client (discretionary portfolio manager or otherwise), the management or administration of a portfolio of securities or the client’s funds. Portfolio managers are registered and regulated under SEBI (Portfolio Managers) Regulations, 2020. According to SEBI guidelines PMS can be offered only by SEBI registered entities. January 1993, marked the beginning of Portfolio Management Service when SEBI issued Securities and Exchange Board of India (Portfolio Managers) Regulations, 1993. These were one of the first few regulations issued by the regulators. These regulations came even before the mutual fund regulations. This shows the importance of the sector to the\n\n*Source: NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026.pdf (Page 225)*",
    "domain": "nism_sebi_investing",
    "status": "verified_trained"
  },
  {
    "id": "nism_62_62",
    "question": "Explain SEBI (Alternative Investment Funds) Regulations 2012 under OVERVIEW OF ALTERNATIVE INVESTMENT FUNDS (AIFs) (NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026).",
    "answer": "### SEBI (Alternative Investment Funds) Regulations 2012 — OVERVIEW OF ALTERNATIVE INVESTMENT FUNDS (AIFs)\n\nSEBI (Alternative Investment Funds) Regulations 2012 (AIF Regulations) that currently regulate such activity define the term ‘Alternative Investment Fund’ (AIF) as one which is primarily a privately pooled investment vehicle.\n\n*Source: NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026.pdf (Page 234)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_63_63",
    "question": "What are the key points of PORTFOLIO CONSTRUCTION PROCESS in NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026?",
    "answer": "### PORTFOLIO CONSTRUCTION PROCESS (NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026)\n\n251 CHAPTER 15: PORTFOLIO CONSTRUCTION PROCESS 15.1. Importance of Asset Allocation Decision Asset allocation is the process of deciding how to distribute an investor’s wealth into different asset classes for investment purposes. An asset class is defined as a collection of securities that have similar characteristics, attributes, and risk/return relationships. Examples of various asset, are bonds, equities, cash and cash like securities etc., A broad asset class, such as “bonds,” can be divided into sub-asset classes, like Treasury bonds, corporate bonds, and junk bonds. Equity can further be divided into large cap, mid cap & small cap. Asset allocation decision is a very important investment decision. This is the starting point for the investor as they set out to achieve their goals. Professional Investment experience has been suggesting that in the long run asset-allocation decision majorly influences the performance of investment portfolios. The asset allocation decision is not an isolated decision, it is a component of the overall portfolio management process. Choice of individual products within an asset class is relevant, but contributes less than the overall allocation, to \n\n*Source: NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026.pdf (Page 251)*",
    "domain": "nism_sebi_investing",
    "status": "verified_trained"
  },
  {
    "id": "nism_64_64",
    "question": "What are the key points of PORTFOLIO PERFORMANCE MEASUREMENT AND EVALUATION in NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026?",
    "answer": "### PORTFOLIO PERFORMANCE MEASUREMENT AND EVALUATION (NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026)\n\n266 CHAPTER 16: PORTFOLIO PERFORMANCE MEASUREMENT AND EVALUATION 16.1 Parameters to define performance – risk and return The main issue in performance measurement and evaluation is the human tendency to focus on the return, the investment has earned over a period of time with little regard to the risk involved in achieving that return. Proper performance measurement should involve recognition of both return and risk of investments. 16.2 Rate of return measures The most vital statistic in measuring the performance of a portfolio is the rate of return. Rate of return has many possible definitions. However, there is one possible definition for each purpose. So, one should make effort to obtain clarity about the purpose for which the performance is to be measured and then look at an appropriate return measure. 16.2.1 Holding period return The most straightforward rate of return is the holding-period-return (HPR), popularly known as total return or point-to-point return. It equals the income generated by an investment plus the change in value of the investment during the period the investment is held, over the beginning value of the investment, expressed as a percentage per annum. For e\n\n*Source: NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026.pdf (Page 266)*",
    "domain": "nism_sebi_investing",
    "status": "verified_trained"
  },
  {
    "id": "nism_65_65",
    "question": "What are the key points of OPERATIONAL ASPECTS OF INVESTMENT MANAGEMENT in NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026?",
    "answer": "### OPERATIONAL ASPECTS OF INVESTMENT MANAGEMENT (NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026)\n\n291 CHAPTER 17: OPERATIONAL ASPECTS OF INVESTMENT MANAGEMENT 17.1 Investors and the investing process 17.1.1 Who can Invest? Investors eligible to invest in the securities markets can be broadly classified into individual investors and institutional investors. Individual investors include resident investors who are competent to contract, Minors through guardians, Hindu undivided family (HUF), Non- resident Indians (NRIs) and Foreign Portfolio Investors (FPI) (Foreign Individual Investors). Individual investors invest and transact from the funds that are owned by them or borrowed by them. Typically, the ticket-size of their investments is small and these investors are spread out geographically. Institutional investors include companies, trusts, charitable organizations and societies. They may be financial institutions, portfolio investors, pension funds, insurance funds and banks, among others. They differ from individual investors in that they need to follow, a formal process for making and executing investment decisions. The charter of the institution and the laws governing it should enable investments as a permitted activity. The apex governing body of the institutional investor,\n\n*Source: NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026.pdf (Page 291)*",
    "domain": "nism_sebi_investing",
    "status": "verified_trained"
  },
  {
    "id": "nism_66_66",
    "question": "Explain SEBI (Investment Adviser) Regulations, 2013 under OPERATIONAL ASPECTS OF INVESTMENT MANAGEMENT (NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026).",
    "answer": "### SEBI (Investment Adviser) Regulations, 2013 — OPERATIONAL ASPECTS OF INVESTMENT MANAGEMENT\n\nSEBI (Investment Adviser) Regulations, 2013 prescribes the documentation essential to make the process of financial advice complete.\n\n*Source: NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026.pdf (Page 328)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_67_67",
    "question": "What are the key points of KEY REGULATIONS in NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026?",
    "answer": "### KEY REGULATIONS (NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026)\n\n334 CHAPTER 18: KEY REGULATIONS Key regulations which need to be kept in mind by Investment Advisers while dealing with clients and relevant regulators are given below briefly: 18.1 Securities Contracts Regulation Act (SCRA 1956) Securities Contracts (Regulation) Act, 1956 is an Act to prevent undesirable transactions in securities by regulating the business of dealing therein by providing for certain matters connected therewith. It provides for direct and indirect control of virtually all aspects of securities trading and the running of stock exchanges. It gives the Central Government the regulatory jurisdiction over (a) stock exchanges through a process of recognition and continued supervision, (b) contracts in securities, and (c) listing of securities on stock exchanges. A transaction in securities between two persons is essentially a contract and this law that specifically applies in the case of a securities contract. 18.2 SEBI Act 1992 The SEBI Act of 1992 was enacted upon “to provide for the establishment of a Board to protect the interests of investors in securities and to promote the development of, and to regulate, the securities market and for matters connected therewith \n\n*Source: NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026.pdf (Page 334)*",
    "domain": "nism_sebi_investing",
    "status": "verified_trained"
  },
  {
    "id": "nism_68_68",
    "question": "Explain SEBI (Prohibition of Fraudulent and Unfair Trade Practices relating to Securities Market) Regulations, 2003 under KEY REGULATIONS (NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026).",
    "answer": "### SEBI (Prohibition of Fraudulent and Unfair Trade Practices relating to Securities Market) Regulations, 2003 — KEY REGULATIONS\n\nSEBI (Prohibition of Fraudulent and Unfair Trade Practices relating to Securities Market) Regulations, 2003 prohibit fraudulent, unfair and manipulative trade practices in securities.\n\n*Source: NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026.pdf (Page 335)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_69_69",
    "question": "Explain SEBI (Prohibition of Insider Trading) Regulations, 2015 under KEY REGULATIONS (NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026).",
    "answer": "### SEBI (Prohibition of Insider Trading) Regulations, 2015 — KEY REGULATIONS\n\nSEBI (Prohibition of Insider Trading) Regulations, 2015 The SEBI (Prohibition of Insider Trading) Regulations, 2015 as amended from time to time has been put in place for the purpose of prohibiting insider trading.\n\n*Source: NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026.pdf (Page 337)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_70_70",
    "question": "Explain SEBI (Investment Advisers) Regulations, 2013 under KEY REGULATIONS (NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026).",
    "answer": "### SEBI (Investment Advisers) Regulations, 2013 — KEY REGULATIONS\n\nSEBI (Investment Advisers) Regulations, 2013 has in the Third Schedule set out a code of conduct to be followed by all Investment Advisers at all times.\n\n*Source: NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026.pdf (Page 351)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_71_71",
    "question": "What are the key points of GRIEVANCE REDRESS MECHANISM in NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026?",
    "answer": "### GRIEVANCE REDRESS MECHANISM (NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026)\n\n377 CHAPTER 20: GRIEVANCE REDRESS MECHANISM 20.1 Consumer Protection Act Consumer Protection Act, 1986 has been enacted to provide for better protection of the interests of consumers and for that purpose to make provision for the establishment of consumer councils and other authorities for the settlement of consumer’s disputes and for matters connected therewith. Consumer means any person who (a) buys any goods for a consideration which has been paid or promised or partly paid and partly promised, or under any system of deferred payment and includes any user of such goods other than the person who buys such goods for consideration paid or promised or partly paid or partly promised, or under any system of deferred payment when such use is made with the approval of such person, but does not include a person who obtains such goods for resale or for any commercial purpose; or (b) hires or avails of any services for a consideration which has been paid or promised or partly paid and partly promised, or under any system of deferred payment and includes any beneficiary of such services other than the person who hires or avails of the services for consideration paid or promised, or partly p\n\n*Source: NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026.pdf (Page 377)*",
    "domain": "nism_sebi_investing",
    "status": "verified_trained"
  },
  {
    "id": "nism_72_72",
    "question": "Explain SEBI (Research Analyst) Regulations, 2014 under NISM-Series-XV-Research Analyst Workbook - September 2026 (NISM-Series-XV-Research Analyst Workbook - September 2026).",
    "answer": "### SEBI (Research Analyst) Regulations, 2014 — NISM-Series-XV-Research Analyst Workbook - September 2026\n\nSEBI (Research Analyst) Regulations, 2014, individuals employed as research analyst and partners of a Research Analyst.\n\n*Source: NISM-Series-XV-Research Analyst Workbook - September 2026.pdf (Page 6)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_73_73",
    "question": "What are the key points of INTRODUCTION TO RESEARCH ANALYST PROFESSION in NISM-Series-XV-Research Analyst Workbook - September 2026?",
    "answer": "### INTRODUCTION TO RESEARCH ANALYST PROFESSION (NISM-Series-XV-Research Analyst Workbook - September 2026)\n\n15 CHAPTER 1: INTRODUCTION TO RESEARCH ANALYST PROFESSION 1.1 Primary Role of a Research Analyst Imagine you've decided to buy a new phone. What would be your process of selection? For the price range decided, you would short list a set of brands, compare various technical specifications and depending upon what factors are important to you - whether it’s the battery-life or the megapixels of camera, you take the decision. This process is very similar to the kind of work Research Analysts2 (RAs) do, to help their clients take investment decisions. There is Research - collection of information from various sources and then Analysis - processing of data to take decisions. Data and information are imperative to the function of the research analyst. RAs need information pertinent to the investment being evaluated. This would include information about the macro and micro economic factors, industry-specific information and company-specific information. • Economic information may be collected from government statistics and data provided by the central bank i.e., the Reserve Bank of India. • Data on global factors may be collected from international agencies such as the International Moneta\n\n*Source: NISM-Series-XV-Research Analyst Workbook - September 2026.pdf (Page 15)*",
    "domain": "nism_sebi_investing",
    "status": "verified_trained"
  },
  {
    "id": "nism_74_74",
    "question": "Explain SEBI (Real Estate Investment Trusts) Regulations, 2014 under INTRODUCTION TO SECURITIES MARKET (NISM-Series-XV-Research Analyst Workbook - September 2026).",
    "answer": "### SEBI (Real Estate Investment Trusts) Regulations, 2014 — INTRODUCTION TO SECURITIES MARKET\n\nSEBI (Real Estate Investment Trusts) Regulations, 2014 (“REIT Regulations”) provide a detailed framework for the registration and regulation of Real Estate Investment Trusts (REITs) in India.\n\n*Source: NISM-Series-XV-Research Analyst Workbook - September 2026.pdf (Page 34)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_75_75",
    "question": "Explain SEBI (Infrastructure Investment Trusts) Regulations, 2014 under INTRODUCTION TO SECURITIES MARKET (NISM-Series-XV-Research Analyst Workbook - September 2026).",
    "answer": "### SEBI (Infrastructure Investment Trusts) Regulations, 2014 — INTRODUCTION TO SECURITIES MARKET\n\nSEBI (Infrastructure Investment Trusts) Regulations, 2014 (InvIT Regulations) provide a detailed framework for the registration and regulation of Infrastructure Investment Trusts (InvITs) in India.\n\n*Source: NISM-Series-XV-Research Analyst Workbook - September 2026.pdf (Page 35)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_76_76",
    "question": "What are the key points of COMPANY ANALYSIS in NISM-Series-XV-Research Analyst Workbook - September 2026?",
    "answer": "### COMPANY ANALYSIS (NISM-Series-XV-Research Analyst Workbook - September 2026)\n\n130 CHAPTER 7: COMPANY ANALYSIS – BUSINESS AND GOVERNANCE 7.1 Role of company analysis in fundamental research As mentioned in Chapter 4, investing in shares involve careful and thorough analysis of a company’s business. However, a company is only a micro unit in its industry and in turn in the economy. Their fortunes will be driven by external conditions including overall macro-economic factors and industry specific factors. Although, these external factors affect every company in the industry, how an individual company performs also depend a lot on company specific factors. Thus, once an analyst understands how an economy is performing and how a particular industry is likely to prosper, they must find answers to company specific questions, which include the following: (i) What is the company’s business? As mentioned in section 6.2, this question drives our definition of the industry. Thus, analyst should understand this at the very beginning. (ii) What is the company’s business model? (iii) Does the company enjoy any competitive advantage compared to its competitors? (iv) Does the company have the necessary capability to exploit opportunities and to withstand any threats? (v) Is \n\n*Source: NISM-Series-XV-Research Analyst Workbook - September 2026.pdf (Page 130)*",
    "domain": "nism_sebi_investing",
    "status": "verified_trained"
  },
  {
    "id": "nism_77_77",
    "question": "What are the key points of CORPORATE ACTIONS in NISM-Series-XV-Research Analyst Workbook - September 2026?",
    "answer": "### CORPORATE ACTIONS (NISM-Series-XV-Research Analyst Workbook - September 2026)\n\n187 CHAPTER 9: CORPORATE ACTIONS 9.1 Philosophy of Corporate Actions A company initiates several actions, apart from those related to its business, that have a direct implication for its stakeholders. These include sharing of surplus with the shareholders in the form of dividend, changes in the capital structure through further issue of shares, buy backs, mergers and acquisitions, corporate restructuring, and delisting, raising debt and others. In a company that has made a public issue of shares, the interest of the minority investors must be protected. Corporate actions are regulated by provisions of the following: • Provisions of the Companies Act, 2013, • Relevant regulations of SEBI, and • Terms of the listing agreement entered into with the stock exchange All corporate actions therefore need to follow the requirements prescribed by these regulations. This includes giving notice to the regulators, stake holders and following the disclosure norms laid down in the applicable clauses. Corporate benefits and actions, as defined above, apply to all investors who appear in the register of members, if the shares are held in physical form or investors whose names appear in the register\n\n*Source: NISM-Series-XV-Research Analyst Workbook - September 2026.pdf (Page 187)*",
    "domain": "nism_sebi_investing",
    "status": "verified_trained"
  },
  {
    "id": "nism_78_78",
    "question": "Explain SEBI (Substantial Acquisition of Shares and Takeover) Regulations, 1997 under CORPORATE ACTIONS (NISM-Series-XV-Research Analyst Workbook - September 2026).",
    "answer": "### SEBI (Substantial Acquisition of Shares and Takeover) Regulations, 1997 — CORPORATE ACTIONS\n\nSEBI (Substantial Acquisition of Shares and Takeover) Regulations, 1997, provide relevant triggers and requirements for an acquirer and offer an opportunity to public shareholders to exit from the company in such situations, if they choose to do so.\n\n*Source: NISM-Series-XV-Research Analyst Workbook - September 2026.pdf (Page 193)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_79_79",
    "question": "What are the key points of VALUATION PRINCIPLES in NISM-Series-XV-Research Analyst Workbook - September 2026?",
    "answer": "### VALUATION PRINCIPLES (NISM-Series-XV-Research Analyst Workbook - September 2026)\n\n198 CHAPTER 10: VALUATION PRINCIPLES 10.1 Difference between Price and Value Mr. Seth Klarman, a known value investor stated “In capital markets, price is set by the most panicked seller; value, which is determined by cash flows and assets, is not. This is both the challenge and the opportunity of investing: to carefully sift through the markets to find the greatest divergence between price and value, and to concurrently avoid the extreme emotions of the crowd and, indeed, to take a stand against them.” Warren Buffett is also known to state frequently “Price is what you pay and Value is what you get.” Price and value are two different concepts in investing. While price is available from the stock market and known to all, value is based on the evaluation and analysis of the valuer at a point in time. There is no formula or method to put to throw a precise number on valuation of an asset. There are uncertainties associated with the inputs that go into the valuation process. As a result, the final output can at best be considered an educated estimate, provided adequate due diligence associated with valuing the asset has been complied with. That is the reason, valuation is often consid\n\n*Source: NISM-Series-XV-Research Analyst Workbook - September 2026.pdf (Page 198)*",
    "domain": "nism_sebi_investing",
    "status": "verified_trained"
  },
  {
    "id": "nism_80_80",
    "question": "What are the key points of FUNDAMENTAL ANALYSIS OF COMMODITIES in NISM-Series-XV-Research Analyst Workbook - September 2026?",
    "answer": "### FUNDAMENTAL ANALYSIS OF COMMODITIES (NISM-Series-XV-Research Analyst Workbook - September 2026)\n\n218 CHAPTER 11: FUNDAMENTAL ANALYSIS OF COMMODITIES 11.1 Supply demand dynamics of commodities The fundamental analysis of commodities is largely dependent on the supply and demand dynamics of a particular commodity whereas in equity market, it is largely the study of balance sheet, profit and loss account as well as cash flow statement and performance of the company, industry and economy. 11.1.1 Supply Side Factors Supply in commodity markets depends on availability and production capacity. Key drivers of supply include: • Production Levels – Crop yields, mining output, oil drilling capacity. • Weather & Natural Disasters – Droughts, floods, hurricanes can disrupt agricultural and energy supplies. • Geopolitical Events – Wars, sanctions, trade restrictions, and OPEC decisions affect energy and metals. • Technology & Infrastructure – Better farming methods, mining technology, and transport reduce supply risk. • Government Policies – Subsidies, tariffs, export bans, and regulations alter supply availability. • Cost of Production – Rising labour costs, energy costs, or other input costs. 11.1.2 Demand Side Factors Demand reflects consumption needs and economic activity. Major drivers\n\n*Source: NISM-Series-XV-Research Analyst Workbook - September 2026.pdf (Page 218)*",
    "domain": "nism_sebi_investing",
    "status": "verified_trained"
  },
  {
    "id": "nism_81_81",
    "question": "What are the key points of FUNDAMENTALS OF RISK AND RETURN in NISM-Series-XV-Research Analyst Workbook - September 2026?",
    "answer": "### FUNDAMENTALS OF RISK AND RETURN (NISM-Series-XV-Research Analyst Workbook - September 2026)\n\n228 CHAPTER 12: FUNDAMENTALS OF RISK AND RETURN 12.1 Concept of Return of Investment and Return on Investment Investment means putting up capital in an identified investment product to earn returns from it. The investor expects two things from the investment: to earn a return and, more importantly to get back the capital invested. The preservation or safety of the capital invested is as important a parameter in evaluating an investment as is the return that it is expected to provide. The return from an investment needs to be evaluated in terms of the level of the return, the volatility in the return and the nature of return: periodic or capital appreciation. The return that an investment generates in money terms is not a correct representation of its level of return. The return must be seen in conjunction with the capital invested to earn it. Return on Capital/investment (ROI) is the comparison of returns with the investment and can be defined for single period as: Return on investment (%) = (Net profit / Investment) × 100 Higher the potential ROI, better for the investors. As a decision tool, it is simple to understand. However, one must be careful while using the ROI numbers for \n\n*Source: NISM-Series-XV-Research Analyst Workbook - September 2026.pdf (Page 228)*",
    "domain": "nism_sebi_investing",
    "status": "verified_trained"
  },
  {
    "id": "nism_82_82",
    "question": "What are the key points of QUALITIES OF A GOOD RESEARCH REPORT in NISM-Series-XV-Research Analyst Workbook - September 2026?",
    "answer": "### QUALITIES OF A GOOD RESEARCH REPORT (NISM-Series-XV-Research Analyst Workbook - September 2026)\n\n247 CHAPTER 13: QUALITIES OF A GOOD RESEARCH REPORT 13.1 Qualities of a Good Research Report Research report is a multipurpose document and does the following: Presents an investment idea - Provides market perspective - Detailed company analysis. All the research analysts have access to, more or less, the same information i.e., annual reports, quarterly reports etc., In-fact, all good analysts and experts of a sector have similar things to say. So how does one stand out and be the best? Research analysts, make a difference by the way in which they present their views, conclusions and recommendations. The communication aspect of an analyst’s job is as important as analysis, of which writing research report is one. Writing research reports, to an extent, is a creative process: creativity in the sense of how one structures the report and communicates the message. What an analyst does is to take in is a lot of financial information and give out is an understandable version of what that financial information means. The process of converting numbers to views does demand for the certain qualities. As with many other creative processes, there is no single answer to this question but there \n\n*Source: NISM-Series-XV-Research Analyst Workbook - September 2026.pdf (Page 247)*",
    "domain": "nism_sebi_investing",
    "status": "verified_trained"
  },
  {
    "id": "nism_83_83",
    "question": "What are the key points of LEGAL AND REGULATORY ENVIRONMENT in NISM-Series-XV-Research Analyst Workbook - September 2026?",
    "answer": "### LEGAL AND REGULATORY ENVIRONMENT (NISM-Series-XV-Research Analyst Workbook - September 2026)\n\n255 CHAPTER 14: LEGAL AND REGULATORY ENVIRONMENT 14.1 Regulatory infrastructure in Financial Markets The regulators in the Indian Financial Market ensure that the market participants behave in a responsible manner so that securities market continues to be a major source of finance for corporate and government and the interest of investors is protected. Objective of all regulators is to create a fair and competitive market place with intermediaries ensuring high standard of services to the market participants. Briefs about various regulators who regulate and contribute towards development of the Financial Market are as given below: 14.1.1 Ministry of Finance The Ministry of Finance is an important ministry within the Government of India. It handles issues related to taxation, financial legislation, financial institutions, capital markets, state finances and the Union Budget. It comprises of five departments: Department of Economic Affairs is the nodal agency of the Central Government to formulate and monitor India’s fiscal policy as well as the functioning of the Capital Market including stock exchanges. Other responsibilities include the mobilization of external resources and manag\n\n*Source: NISM-Series-XV-Research Analyst Workbook - September 2026.pdf (Page 255)*",
    "domain": "nism_sebi_investing",
    "status": "verified_trained"
  },
  {
    "id": "nism_84_84",
    "question": "Explain SEBI (Prohibition of Insider Trading) Regulations 2015 under LEGAL AND REGULATORY ENVIRONMENT (NISM-Series-XV-Research Analyst Workbook - September 2026).",
    "answer": "### SEBI (Prohibition of Insider Trading) Regulations 2015 — LEGAL AND REGULATORY ENVIRONMENT\n\nSEBI (Prohibition of Insider Trading) Regulations 2015 states that an insider shall not communicate, provide, or allow access to any unpublished price sensitive information, relating to a company or securities listed or proposed to be listed, to any person including other insiders except where such communication is in furtherance of legitimate purposes, the performance of duties or discharge of legal obligations.\n\n*Source: NISM-Series-XV-Research Analyst Workbook - September 2026.pdf (Page 263)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_85_85",
    "question": "Explain SEBI (Unfair Trade Practices) Regulations, 2003 under LEGAL AND REGULATORY ENVIRONMENT (NISM-Series-XV-Research Analyst Workbook - September 2026).",
    "answer": "### SEBI (Unfair Trade Practices) Regulations, 2003 — LEGAL AND REGULATORY ENVIRONMENT\n\nSEBI (Unfair Trade Practices) Regulations, 2003 relates to investigation of transactions of the nature described above.\n\n*Source: NISM-Series-XV-Research Analyst Workbook - September 2026.pdf (Page 268)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_86_86",
    "question": "Explain SEBI (Investment Advisers) Regulations, 2013 under LEGAL AND REGULATORY ENVIRONMENT (NISM-Series-XV-Research Analyst Workbook - September 2026).",
    "answer": "### SEBI (Investment Advisers) Regulations, 2013 — LEGAL AND REGULATORY ENVIRONMENT\n\nSEBI (Investment Advisers) Regulations, 2013 and Regulation 25 (2) of SEBI (Research Analysts) Regulations, 2014 respectively.\n\n*Source: NISM-Series-XV-Research Analyst Workbook - September 2026.pdf (Page 291)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_87_87",
    "question": "What are the key points of TECHNICAL ANALYSIS in NISM-Series-XV-Research Analyst Workbook - September 2026?",
    "answer": "### TECHNICAL ANALYSIS (NISM-Series-XV-Research Analyst Workbook - September 2026)\n\n296 CHAPTER 15: TECHNICAL ANALYSIS LEARNING OBJECTIVES After studying this chapter, you should be able to: • Understand the core philosophy and assumptions behind technical analysis. • Differentiate between technical and fundamental analysis • Identify and interpret common chart types: line, bar, candlestick, and point & figure. • Comprehend the six tenets of Dow Theory and their relevance today. • Analyse primary trends, secondary reactions, and minor movements. • Recognise key reversal patterns like • Identify continuation patterns: Triangles, Flags, Pennants, and Rectangles. • Draw and validate trendlines using swing highs as lows. • Apply technical indicators like Moving Averages, MACD, RSI, Bollinger Bands etc. 15.1 Introduction to Technical Analysis Technical Analysis is a method of evaluating securities by analyzing statistical trends gathered from trading activity, primarily price and volume. Unlike fundamental analysis, which focuses on a company’s financial health, technical analysis assumes that all relevant information is already reflected in the price. The core philosophy and assumptions of Technical Analysis can be briefly summarized as follows: i. Price Discounts Eve\n\n*Source: NISM-Series-XV-Research Analyst Workbook - September 2026.pdf (Page 296)*",
    "domain": "nism_sebi_investing",
    "status": "verified_trained"
  },
  {
    "id": "nism_88_88",
    "question": "Explain In 1919, Chicago Butter and Egg Board, a spin-off of CBOT, wa as covered in 12 NISM-Series-VIII Equity Derivatives Certification Examination (Page 13).",
    "answer": "### In 1919, Chicago Butter and Egg Board, a spin-off of CBOT, wa\n\n12 In 1919, Chicago Butter and Egg Board, a spin-off of CBOT, was reorganised to allow futures trading. Later its name was changed to Chicago Mercantile Exchange (CME). In 1972, Chicago Mercantile Exchange introduced International Monetary Market (IMM), which allowed trading in currency futures. In 1973, Chicago Board Options Exchange (CBOE) became the first marketplace for trading listed options. In 1975, CBOT introduced Treasury bill futures contract. It was the first successful pure interest rate futures. In 1977, CBOT introduced T-bond futures contract. In 1982, CME introduced Eurodollar futures contract. In 1982, Kansas City Board of Trade launched the first stock index futures. In 1983, Chicago Board Options Exchange (CBOE) introduced option on stock indices with the S&P 100® (OEX) and S&P 500® (SPXSM) Indices. Factors influencing the growth of derivative market globally Over the last five decades, the derivatives market has seen a phenomenal growth. Many derivative contracts wer\n\n*Source: 12 NISM-Series-VIII Equity Derivatives Certification Examination.pdf (Page 13)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_89_89",
    "question": "Explain In 1999, The Securities Contract Regulation Act as covered in 12 NISM-Series-VIII Equity Derivatives Certification Examination (Page 14).",
    "answer": "### In 1999, The Securities Contract Regulation Act\n\n13 for charging initial margins, membership details and net-worth criterion, deposit requirements and real time monitoring of positions requirements. In 1999, The Securities Contract Regulation Act (SCRA) was amended to include “derivatives” within the domain of ‘securities’ and a regulatory framework was developed for governing derivatives trading. In March 2000, the government repealed a three- decade-old notification, which prohibited forward trading in securities. The exchange traded derivatives started in India in June 2000 with SEBI permitting BSE and NSE to introduce the equity derivatives segment. To begin with, SEBI approved trading in index futures contracts based on Nifty and Sensex, which commenced trading in June 2000. Later, trading in Index options commenced in June 2001 and trading in options on individual stocks commenced in July 2001. Futures contracts on individual stocks started in November 2001. Metropolitan Stock Exchange of India Limited (MSEI) started trading in\n\n*Source: 12 NISM-Series-VIII Equity Derivatives Certification Examination.pdf (Page 14)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_90_90",
    "question": "Explain Role of emotions in goal setting as covered in NISM Series-X-B_Investment Adviser Level 2 (Page 14).",
    "answer": "### Role of emotions in goal setting\n\n13 17.1 Role of emotions in goal setting ....................................................................................403 17.2 Nudging the investor to behave better .........................................................................406 17.3 Role of Investment Adviser in management of client emotions ...................................407 MODULE 12: COMPREHENSIVE INVESTMENT ADVICE ............................................................ 409 CHAPTER 18: RISK PROFILING FOR INVESTORS ...................................................................... 410 18.1 Risk Profiling for Investors and Risk Profiling Approach ................................................410 18.2 Parameters for Risk Profiling .........................................................................................412 18.3 Role of Risk Profiling in Asset Allocation .......................................................................413 CHAPTER 19: COMPARISON OF PRODUCTS ACROSS CATEGORIES .....\n\n*Source: NISM Series-X-B_Investment Adviser Level 2.pdf (Page 14)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_91_91",
    "question": "Explain Syllabus Outline and Weightages Chapter No as covered in NISM Series-X-B_Investment Adviser Level 2 (Page 15).",
    "answer": "### Syllabus Outline and Weightages Chapter No\n\n14 Syllabus Outline and Weightages Chapter No. Module/ Chapter Name Module-wise Marks Module 7: Risk Management and Insurance Planning Chapter 1 Basics of Insurance 25 Chapter 2 Features of Life Insurance Products Chapter 3 Features of non-Life Insurance Products Module 8: Retirement Planning Chapter 4 Retirement Planning Basics 30 Chapter 5 Retirement Products Chapter 6 Miscellaneous aspects of Retirement Planning Module 9: Taxation Chapter 7 Concepts of Taxation 20 Chapter 8 Capital Gains Chapter 9 Income from Other Sources Chapter 10 Taxation of Debt Products Chapter 11 Taxation of Equity Products Chapter 12 Taxation of Other Products Chapter 13 Tax provisions for Special Cases Module 10: Estate Planning Chapter 14 Basics of Estate Planning 20 Chapter 15 Tools for Estate Planning Module 11: Behavioral Finance Chapter 16 Basics of Behavioral Finance 10 Chapter 17 Behavioral Finance in practice Module 12: Comprehensive Financial Advice Chapter 18 Risk Profiling for Investors 45 Chapte\n\n*Source: NISM Series-X-B_Investment Adviser Level 2.pdf (Page 15)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_92_92",
    "question": "How much would it cost?",
    "answer": "### NISM Reference (NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026)\n\n16 important”. When that happens, the ‘important but not-so-urgent’ tasks are not planned for in time until they also enter the quadrant 1, becoming urgent. The same principle applies to financial goals, too. A large number of people struggle with their finances since they do not plan for the important and not urgent events in life. Wisdom suggests that if one plans well for those important and not urgent tasks (and goals), life changes for the better. In order to achieve this, it is important to first classify the financial goals – those events in life in terms of timeline and importance in one’s life. 1.1.4 Financial Goals, Time Horizon for their achievement and Inflation The next step would be to assign amounts to the financial goals. In the process of planning, this is an important question: How much would it cost? Shalini, the eight-year-old, wants to be a space scientist, for which she needs good quality education. How much would such education cost? Well, this question must be answered in terms of the amount needed when Shalini reaches college. And that is roughly a decade fro\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 16)*",
    "domain": "nism_sebi_investing",
    "status": "verified_trained"
  },
  {
    "id": "nism_93_93",
    "question": "Explain Features of and differences between Open-ended schemes, Close as covered in NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026 (Page 12).",
    "answer": "### Features of and differences between Open-ended schemes, Close\n\n12 11.3 Features of and differences between Open-ended schemes, Close-ended schemes, Interval schemes and Exchange Traded Funds (ETFs) ........................................................... 203 11.4 Regulatory Framework of Mutual Funds ....................................................................... 204 11.5 Mutual Fund Products ................................................................................................... 204 11.6Mutual Fund Investment Options ................................................................................... 214 11.7 Triggers in Mutual Fund Investment.............................................................................. 215 11.8 Process associated with Investment in Mutual Funds .................................................. 215 11.9 Systematic Transactions ................................................................................................ 218 11.10 Investment Modes ............................................\n\n*Source: NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026.pdf (Page 12)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_94_94",
    "question": "Explain Investors and the investing process as covered in NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026 (Page 14).",
    "answer": "### Investors and the investing process\n\n14 17.1 Investors and the investing process .............................................................................. 291 17.2 PAN and KYC Process ..................................................................................................... 296 17.3 Dematerialisation and Re-materialisation of Securities ................................................ 302 17.4 Power of Attorney .......................................................................................................... 306 17.5 Account Opening Process for Non-Residents ................................................................ 307 17.6 Process of Consolidating, reorganising and folio keeping/Maintenance of Investments ................................................................................................................................................ 312 17.7 Change in Status of Special Investor Categories ............................................................ 319 17.8. Payment Instrumen\n\n*Source: NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026.pdf (Page 14)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_95_95",
    "question": "Explain Discounted Cash Flows Model for Business Valuation as covered in NISM-Series-XV-Research Analyst Workbook - September 2026 (Page 12).",
    "answer": "### Discounted Cash Flows Model for Business Valuation\n\n12 10.5 Discounted Cash Flows Model for Business Valuation ...................................................... 200 10.6 Relative valuation .............................................................................................................. 205 10.7 Earnings Based Valuation Matrices ................................................................................... 205 10.8 Assets based Valuation Matrices ....................................................................................... 209 10.9 Relative Valuations - Trading and Transaction Multiples .................................................. 213 10.10 Sum-Of-The-Parts (SOTP) Valuation .................................................................................. 213 10.11 Other Valuation Parameters in New Age Economy and Businesses ................................. 214 10.12 Objectivity of Valuations .................................................................................................... 214 10\n\n*Source: NISM-Series-XV-Research Analyst Workbook - September 2026.pdf (Page 12)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_96_96",
    "question": "Explain CHAPTER 13 as covered in NISM-Series-XV-Research Analyst Workbook - September 2026 (Page 13).",
    "answer": "### CHAPTER 13\n\n13 CHAPTER 13: QUALITIES OF A GOOD RESEARCH REPORT .................................................... 247 13.1 Qualities of a Good Research Report .................................................................................. 247 13.2 Checklist Based Approach to the Research Reports ........................................................... 250 13.3 A Sample Checklist for Investment Research Reports ........................................................ 250 CHAPTER 14: LEGAL AND REGULATORY ENVIRONMENT ..................................................... 255 14.1 Regulatory infrastructure in Financial Markets .................................................................. 255 14.2 Important regulations in Indian Securities Market ............................................................. 259 14.3 Code of Conduct for Research Analysts .............................................................................. 275 14.4 Management of Conflicts of Interest and Disclosure \n\n*Source: NISM-Series-XV-Research Analyst Workbook - September 2026.pdf (Page 13)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_97_97",
    "question": "Explain CHAPTER 1 as covered in NISM-Series-XV-Research Analyst Workbook - September 2026 (Page 15).",
    "answer": "### CHAPTER 1\n\n15 CHAPTER 1: INTRODUCTION TO RESEARCH ANALYST PROFESSION 1.1 Primary Role of a Research Analyst Imagine you've decided to buy a new phone. What would be your process of selection? For the price range decided, you would short list a set of brands, compare various technical specifications and depending upon what factors are important to you - whether it’s the battery-life or the megapixels of camera, you take the decision. This process is very similar to the kind of work Research Analysts2 (RAs) do, to help their clients take investment decisions. There is Research - collection of information from various sources and then Analysis - processing of data to take decisions. Data and information are imperative to the function of the research analyst. RAs need information pertinent to the investment being evaluated. This would include information about the macro and micro economic factors, industry-specific information and company-specific information. • Economic information may be collected \n\n*Source: NISM-Series-XV-Research Analyst Workbook - September 2026.pdf (Page 15)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_98_98",
    "question": "Explain Independence and Neutrality of view - During the research, an as covered in NISM-Series-XV-Research Analyst Workbook - September 2026 (Page 19).",
    "answer": "### Independence and Neutrality of view - During the research, an\n\n19 Independence and Neutrality of view - During the research, analysts must have an unbiased opinion and should always hold their independence. Their analysis should be based on factual information and not led by personal inclinations. Also, they must make it clear to the management to not reveal any information which is not available in the public domain. Network - Analysts may use their network to acquire views from professionals/experts relevant to the research, who would be able to provide meaningful insights into the company’s performance and plans. The person who is responsible for the important activities and understands the heartbeat of the company would be the most relevant contact and this person may not necessarily be from top management. Competitors and other stakeholders of the business such as suppliers, distributors, retailers and customers can also provide meaningful inputs to analysts in the research process. Clarity of questions - As analysts start analysing a company\n\n*Source: NISM-Series-XV-Research Analyst Workbook - September 2026.pdf (Page 19)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_99_99",
    "question": "Explain Index Committee as covered in 12 NISM-Series-VIII Equity Derivatives Certification Examination (Page 25).",
    "answer": "### Index Committee\n\n24 decision of inclusion or removal of a security from the index is taken by a specialized committee known as the Index Committee. Implementation of eligibility criteria for derivatives on existing Non-Benchmark Indices As per SEBI Circular2 dated October 30, 2025, Stock Exchanges shall follow the following prudential norms for derivatives on existing non-benchmark indices: a) Minimum of 14 constituents b) Top constituent weight ≤ 20% c) Combined weight of the top 3 constituents ≤ 45% d) Descending weight structure Implementation Timeline & Method: Non- Benchmark Indices Timeline Mode of Implementation BANKEX (BSE) and FINNIFTY (NSE) up to Dec 31, 2025 Single tranche BANKNIFTY (NSE) up to Mar 31, 2026 Four monthly tranches Illustration: Four- Tranche Weight Adjustment: Tranche Start Weight Calculation Adjusted Weight Month 1 28% (Actual weight - desired weight)/4 (28 - 20)/4 = 2% 26% Month 2 25.5% (Actual weight - desired weight)/3 (25.5 - 20)/3 = 1.83% 23.67% Month 3 23% (Actual weigh\n\n*Source: 12 NISM-Series-VIII Equity Derivatives Certification Examination.pdf (Page 25)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_100_100",
    "question": "Explain Sample questions 1 as covered in 12 NISM-Series-VIII Equity Derivatives Certification Examination (Page 28).",
    "answer": "### Sample questions 1\n\n27 Sample questions 1. State whether TRUE or FALSE: Impact cost is low when the liquidity in the system is poor. (a) True (b) False 2. Which of the following costs is not actually paid by the market participants but arises due to lack of liquidity? (a) Securities Transaction Tax (b) Impact cost (c) SEBI charges (d) Brokerage\n\n*Source: 12 NISM-Series-VIII Equity Derivatives Certification Examination.pdf (Page 28)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_101_101",
    "question": "Explain It is only prudent for an investor to do a detailed analysis as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 30).",
    "answer": "### It is only prudent for an investor to do a detailed analysis\n\n30 biases is that the investor does not gather enough information to be able to identify more opportunities or to evaluate various risks related to investment avenues. It is only prudent for an investor to do a detailed analysis as is possible, without taking such shortcuts. It is important to avoid behavioral biases in investment decisions. To detach emotions from investments, it is better to take the opinion of a third person i.e. Registered Investment Advisor (RIA) or Mutual Fund Distributor (MFD). 1.7 Risk Profiling The risk profilers try to ascertain the risk appetite of the investor so that one does not sell mutual fund schemes that carry a higher risk than what the investor can handle. In order to ascertain the risk appetite, the following must be evaluated:  The need to take risks  The ability to take risks, and  The willingness to take risks Out of the above, the need to take risks arises when the investor needs higher returns to reach one’s goals. The ability to take risk \n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 30)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_102_102",
    "question": "Explain Financial advisory and execution Investment Advisers may enga as covered in NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026 (Page 29).",
    "answer": "### Financial advisory and execution Investment Advisers may enga\n\n29 1.6 Financial advisory and execution Investment Advisers may engage with their clients at various levels and the scope of services they offer may vary depending on their skills, capabilities and business model. In several countries, including India, there has been regulatory action in defining the role of various intermediaries that deal with investors. When a relationship manager, financial adviser, wealth manager or other entity, irrespective of the nomenclature used, sells financial products to a client as part of his defined role or business, and earns a commission from the producer of the financial product, there is a potential conflict of interest. The seller of the product may not act in the interest of the client, but may push products that earn a higher commission. This may lead to mis-selling, where a product not suitable to the client’s needs, or not in line with the client’s risk preference may be sold in a manner harmful to the customer’s interest. One of the regulatory\n\n*Source: NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026.pdf (Page 29)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_103_103",
    "question": "Explain This is to ensure that the commissions earned on selling fina as covered in NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026 (Page 30).",
    "answer": "### This is to ensure that the commissions earned on selling fina\n\n30 transactions. This is to ensure that the commissions earned on selling financial products, does not influence their advice to their clients. Under the amendments to the Investment Adviser Regulations, SEBI has said that individual Investment advisers cannot undertake both advisory and distribution. They have the choice to register as either of the two. A non-individual investment adviser will have client level segregation at the group level for these services. It also has to maintain an arm’s length relationship by providing the advisory services through a separate division or department. Individual Investment advisers are allowed to provide execution services but through direct schemes or products in the securities market. However, no consideration can be received at the investment advisers group or family level for these services. b. Execution only services: Some Investment Advisers do not charge their clients for advice as their core function is distributing financial products. T\n\n*Source: NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026.pdf (Page 30)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_104_104",
    "question": "Explain Insurance Act, 1938 as covered in NISM-Series-XV-Research Analyst Workbook - September 2026 (Page 24).",
    "answer": "### Insurance Act, 1938\n\n24 which provides a combined benefit risk on the life of the persons and investment by such persons and issued by an insurer referred to in clause (9) of section 2 of the Insurance Act, 1938 (4 of 1938);] 6. units or any other instrument issued by any pooled investment vehicle; 7. Any certificate or instrument (by whatever name called), issued to an investor by an issuer being a special purpose distinct entity which possesses any debt or receivable, including mortgage debt, assigned to such entity and acknowledging beneficial interest of such investor in such debt or receivable, including mortgage debt as the case may be. 8. Government securities • Such other securities as may be declared by the Central Government to be securities and • Rights or interest in securities for e.g., Electronic Gold Receipts are declared as securities vide gazette notification dated 24 December 2021. Electronic Gold Receipt” means an electronic receipt issued on the basis of deposit of underlying physical g\n\n*Source: NISM-Series-XV-Research Analyst Workbook - September 2026.pdf (Page 24)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_105_105",
    "question": "Explain Debentures as covered in NISM-Series-XV-Research Analyst Workbook - September 2026 (Page 25).",
    "answer": "### Debentures\n\n25 2.2.2 Debentures/Bonds/Notes Issued by: Companies, Government, Special Purpose Vehicles (SPVs), Other entities Investors: Institutional and Individual Medium: Direct issuance by issuers through Stock Exchange (If listed) Regulator: RBI, SEBI, Regulators under the Companies Act, Ministry of Corporate Affairs (MCA), National Company Law Tribunal (NCLT) Debentures/Bonds/Notes are instruments for raising debt. Debentures are either unsecured or secured (backed by collateral support) in nature. There are variety of debentures/bonds such as fully convertible, non-convertible and partly convertible debentures. These could be in Domestic as well as foreign currency. Though the words Debentures/Bonds/Notes are used interchangeably, their structure, collateral provisions, country of usage, and maturity dimensions may be different. Therefore, it is advised that the analysts should always be aware of the terminology relevant for a country, by examining and reading thoroughly the features of the\n\n*Source: NISM-Series-XV-Research Analyst Workbook - September 2026.pdf (Page 25)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_106_106",
    "question": "Explain Euro bonds, are bonds issued in a currency that is different as covered in NISM-Series-XV-Research Analyst Workbook - September 2026 (Page 27).",
    "answer": "### Euro bonds, are bonds issued in a currency that is different\n\n27 Euro bonds, are bonds issued in a currency that is different from the currency of the country in which it is issued. For example, if a company issues a US dollar denominated bonds in Kuwait, it would be referred as a Euro bond as the currency of the bond (USD) is different from currency of the country in which it is issued (Kuwaiti Dinar). Euro bonds denominated in Indian rupees (INR) are referred as Masala bonds. These bonds are issued outside of India but are denominated in Indian Rupees. Masala bonds were issued for the first time in November 2014 by International Finance Corporation and was listed in the London Stock Exchange. As against foreign currency bonds issued by Indian entities, which create currency risk for the issuer, masala bonds transfer the currency risk to the foreign investor. Since the bonds are denominated in INR, if INR depreciates against the currency of the country of issue, the amount received by the investor will be less in their local currency terms. 2.2.\n\n*Source: NISM-Series-XV-Research Analyst Workbook - September 2026.pdf (Page 27)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_107_107",
    "question": "Explain The composition of stocks in the index is reviewed and modifi as covered in NISM-Series-XV-Research Analyst Workbook - September 2026 (Page 28).",
    "answer": "### The composition of stocks in the index is reviewed and modifi\n\n28 The composition of stocks in the index is reviewed and modified from time to time to keep the index representative of the underlying market. Some of the other common indices in India are listed below: • Nifty Next 50 • Nifty 100 • Nifty 500 • S&P BSE 100 • S&P BSE 500 • S&P BSE MidCap • S&P BSE SmallCap There are also sector indices for banking, information technology, pharma, fast-moving consumer goods and such other sectors, created by the exchanges to enable tracking specific sectors. The major uses of indices are: • As a reference point to compare the returns other asset classes such as gold or debt. • As a benchmark to compare the returns of an active equity fund/portfolio • As a barometer of the economy or any sector of the economy in a country • As a real time indicator of market sentiments and that of investors. • As an underlying for Index Funds, derivatives like Index Futures and Options. 2.2.5 Mutual Fund Units Issued by: Mutual Funds Investors: Institutional and Individu\n\n*Source: NISM-Series-XV-Research Analyst Workbook - September 2026.pdf (Page 28)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_108_108",
    "question": "Explain The unit capital of closed-ended funds is fixed and they sell as covered in NISM-Series-XV-Research Analyst Workbook - September 2026 (Page 29).",
    "answer": "### The unit capital of closed-ended funds is fixed and they sell\n\n29 The unit capital of closed-ended funds is fixed and they sell a specific number of units. Units of closed- ended funds can be bought or sold in the stock market where they are mandatorily listed and later traded. 2.2.6 Exchange Traded Funds (ETFs) Issued by: Mutual Funds Investors: Institutional and Individual Medium: Direct issuance by mutual funds and marketed by Authorised Participants Regulator: SEBI, Exchange Traded Fund (ETF) is an investment vehicle that invests funds pooled by investors to track an index, a commodity (e.g Gold) or a basket of assets. It is like an index fund in the sense that its portfolio reflects the index it tracks. But, unlike an index fund, the units of the ETF are listed and traded in demat form on a stock exchange and their price changes continuously to reflect changes in the index or commodity prices. Typically, the ETFs are sponsored by an existing mutual fund or any global asset management companies. Then larger broking houses, international banks,\n\n*Source: NISM-Series-XV-Research Analyst Workbook - September 2026.pdf (Page 29)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_109_109",
    "question": "Explain Underlying instrument and underlying price as covered in 12 NISM-Series-VIII Equity Derivatives Certification Examination (Page 32).",
    "answer": "### Underlying instrument and underlying price\n\n31 Underlying instrument and underlying price: The underlying instrument refer to the index or stock on which the futures contract is traded. In the above example, the underlying asset is the Nifty 50 index. The underlying price is the spot price or the price at which the underlying asset trades in the cash market. In this example, the underlying price is the value of the Nifty index on October 03, 2025 which is 24894.25. Contract multiplier or Contract Size: Futures contracts are traded in lots. The lot size or contract size for the index and stock futures is determined by the exchange. Contract sizes are different for each stock and index traded in the derivatives segment. The contract size can be changed by the exchange from time to time, depending upon the changes in the index level and stock prices. To arrive at the contract value, we must multiply the futures price with the contract multiplier (i.e., multiply the futures price with the lot size). Suppose, the contract size for th\n\n*Source: 12 NISM-Series-VIII Equity Derivatives Certification Examination.pdf (Page 32)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_110_110",
    "question": "Explain NSE expire on the last Tuesday of the respective month as covered in 12 NISM-Series-VIII Equity Derivatives Certification Examination (Page 33).",
    "answer": "### NSE expire on the last Tuesday of the respective month\n\n32 NSE expire on the last Tuesday of the respective month (or the day before if the last Tuesday is a trading holiday). In the above example, the Oct Nifty futures contract will cease to trade on Oct 28, 2025 and all open positions of the Oct series will be compulsorily settled by the exchange. A new contract (in this example - January 2025) is introduced on the trading day following the expiry day of the near month contract. The monthly futures contracts on the Nifty Financial Services Index expire on the last Tuesday of their expiry month. It will help to reduce market concentration risk and control expiry-day volatility in equity derivatives by regulating expiry days across stock exchanges. Monthly and weekly futures contracts on the BSE Sensex and the BSE Bankex have different expiration dates. 🔹 Key Measures • Uniform Expiry Days: Exchanges can only choose either Tuesday or Thursday as the expiry day for all equity derivatives contracts. • Weekly Contracts: Each exchange can offer\n\n*Source: 12 NISM-Series-VIII Equity Derivatives Certification Examination.pdf (Page 33)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_111_111",
    "question": "Explain For equity derivatives, carrying cost is the interest paid to as covered in 12 NISM-Series-VIII Equity Derivatives Certification Examination (Page 36).",
    "answer": "### For equity derivatives, carrying cost is the interest paid to\n\n35 asset till delivery, less the income earned on the asset during the holding period. For equity derivatives, carrying cost is the interest paid to finance the purchase less (minus) dividend earned. For example, assume the share of ABC Ltd is trading at Rs. 100 in the cash market. A person wishes to buy the share but does not have money. In that case he would have to borrow Rs. 100 at the rate of, say, 6% per annum. Suppose that he holds this share for one year and in that year, he expects the company to give 200% dividend on its face value of Rs. 1 i.e., dividend of Rs. 2. Thus his net cost of carry = Interest paid – dividend received = 6 – 2 = Rs. 4. Therefore, break even futures price for him should be Rs.104. It is important to note that cost of carry may be different for different participants. Margin Account As the exchange guarantees the settlement of all the trades, to protect itself against default by either counterparty, it charges various margins from brokers. Brokers in tu\n\n*Source: 12 NISM-Series-VIII Equity Derivatives Certification Examination.pdf (Page 36)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_112_112",
    "question": "Explain Parameters Direct Insurance Broker Insurance Agent Corporate as covered in NISM Series-X-B_Investment Adviser Level 2 (Page 37).",
    "answer": "### Parameters Direct Insurance Broker Insurance Agent Corporate\n\n36 Parameters Direct Insurance Broker Insurance Agent Corporate Insurance Agent dispassionately advices the policyholder on the products of all Insurers whom he is representing and the product best suited to the specific needs of the prospect three health Insurance companies Can Charge Fees to the Client and get commission from the Insurance Company Get commissions from the Insurance Company Get commissions from the Insurance Company(ies) 1.8.4 Regulations for Insurance Intermediaries under IRDAI Regulations In order to make insurance intermediaries such as agents and brokers more accountable and reduce instances of mis-selling, insurance agents have to ensure that they sell policies based on product suitability parameters such as risk appetite and financial goals of their clients. Insurance agents will have to justify product suitability before selling it to clients. Suitability analysis has been optional for quite some time. As a result, most agents skip this section in the proposal \n\n*Source: NISM Series-X-B_Investment Adviser Level 2.pdf (Page 37)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_113_113",
    "question": "Explain Investment Advisers as covered in NISM Series-X-B_Investment Adviser Level 2 (Page 38).",
    "answer": "### Investment Advisers\n\n37 1.8.5 Do’s and Don’ts under SEBI (Investment Advisers) Regulations, 2013 SEBI (Investment Advisers) Regulations (IA regulations) provide an exemption to an insurance agent or insurance broker registered with IRDAI who offers investment advice solely in insurance products. However, if the insurance agent or insurance broker also offers investment advice on non-insurance securities or investment products then such advice would be covered by IA regulations. In that case, while advising on insurance based security or Investment products also the IA cum insurance intermediary would need to keep the principle of risk profiling, suitability and fiduciary responsibility to the client in mind.\n\n*Source: NISM Series-X-B_Investment Adviser Level 2.pdf (Page 38)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_114_114",
    "question": "Explain A and Rs as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 32).",
    "answer": "### A and Rs\n\n32 of Rs. 1,000 each in both the cases, the value in both the cases would stand at Rs. 1,200 in asset A and Rs. 950 in asset B, with the total portfolio value at Rs. 2,150. The current allocation stands at 55.81 percent in asset A and 44.19 percent in asset B. This needs to be restored to 50:50. That means selling some part of the investment in asset A (worth Rs. 125) and buying some in asset B. As we can see here the asset A, which has gone up, is sold; and asset B, which has gone down, is bought. This happens automatically, without the investor having to take a view on the direction of the markets. The rebalancing approach can work very well over the years when the various asset categories go through many market cycles of ups and downs. On the other hand, one may also need to do a rebalancing of the asset allocation, when the investor’s situation changes and thus the needs or the risk appetite might have changed. Rebalancing is required in the case of strategic asset allocation as we\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 32)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_115_115",
    "question": "Explain So, the next logical question is as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 33).",
    "answer": "### So, the next logical question is\n\n33 So, the next logical question is: “Which of the two choices is better – investing oneself or taking professional help to manage my investments?” This question should be broken down into three components: 1. Can one do the job oneself? 2. Does one want to do it? 3. Can one afford to outsource? Can one do the job oneself? This is the question about ability. In order to do a good job, there are a few requirements, viz., ability to do the job and the availability of time required for the same. There are tasks where one may not have the skills and knowledge, e.g., a history teacher may not be able to help her daughter to study Mathematics in the higher classes. At the same time, one may not have enough time required for the job. In either case, one is unable to do manage money oneself and should consider outsourcing it. Does one want to do it? Even when one has the required skills and knowledge to manage one’s money, it is very likely that one may not enjoy money management–either the re\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 33)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_116_116",
    "question": "Explain Table 2 as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 38).",
    "answer": "### Table 2\n\n38 Table 2.1: Examples of Investment Objectives Investment Objectives Mutual Fund Category The scheme intends to provide reasonable income along with high liquidity by investing in only Debt and money market securities with the maturity upto 91 days. Liquid fund To generate capital appreciation/income from a portfolio, predominantly invested in equity and equity related instruments Equity fund The primary objective of the scheme is to generate long term capital appreciation by investing in a mix of asset class i.e. equity, debt, InvITs and commodities related instruments as permitted by SEBI. Hybrid fund The primary objective of the scheme is to support goal-based investing by reducing risk over time through a pre-determined maturity structure and a glide path strategy for asset allocation across asset classes. Life Cycle Fund As can be seen from the above examples, the investment objectives are a combination of safety, liquidity, and returns (be it regular income or long-term capital \n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 38)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_117_117",
    "question": "Explain Recurring Expenses The fees or commissions paid to various mu as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 40).",
    "answer": "### Recurring Expenses The fees or commissions paid to various mu\n\n40 Recurring Expenses The fees or commissions paid to various mutual fund constituents come out of the expenses charged to the mutual fund scheme. These are known as recurring expenses. These expenses are charged as a percentage to the scheme’s assets under management (AUM). The scheme expenses are deducted while calculating the NAV. This means that higher the expenses, lower the NAV, and hence lower the investor returns. Given this, SEBI has imposed strict limits on how many expenses could be charged to the scheme. For running the scheme of mutual funds, operating expenses are also incurred. Net Asset Value The true worth of a unit of the mutual fund scheme is otherwise called Net Asset Value (NAV) of the scheme. When the investment activity is profitable, the true worth of a unit increases. When there are losses, the true worth of a unit decreases. The NAV is also the net realizable value per unit in case the scheme is to be liquidated–how much money could be generated if all the hol\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 40)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_118_118",
    "question": "Explain In Excel the CAGR can be found out by the Rate Formula CAGR as covered in NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026 (Page 38).",
    "answer": "### In Excel the CAGR can be found out by the Rate Formula CAGR\n\n38 CAGR = ((1.2) ^ (1/2)) - 1 = 1.095 – 1 = 0.095 = 9.5% In Excel the CAGR can be found out by the Rate Formula CAGR = RATE(Years,,-PV,FV) In the above example NPER or years =2 PV = -100 FV = 120 =RATE(2,,-100,120) =0.0954 or 9.54% CAGR is the accepted standard measure of return on investment in financial markets, except in case of returns that involve periods of less than one year. The following example shows how CAGR is computed for a mutual fund investment. Assume that Rs. 10.50 was invested in a mutual fund and redeemed for Rs. 12.25 at the end of 3 years. What is the compounded rate of return? In this problem, Rs.10.50 grew at some compounded rate to become Rs.12.25 at the end of 3 years. To solve for the CAGR, we use the formula: CAGR = ((12.25/10.5) ^ (1/3)) – 1 = 5.27% The same formula may be applied for fractional compounding periods. Consider this example: An investor purchased mutual fund units at an NAV of Rs.11. After 450 days, she redeemed it at Rs.13.50. What is her comp\n\n*Source: NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026.pdf (Page 38)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_119_119",
    "question": "Explain DRs may feature with two-way fungibility, subject to regulato as covered in NISM-Series-XV-Research Analyst Workbook - September 2026 (Page 32).",
    "answer": "### DRs may feature with two-way fungibility, subject to regulato\n\n32 DRs may feature with two-way fungibility, subject to regulatory provisions of the countries involved. Two-way fungibility means that the equity shares issued by a company, can be bought in its country’s market and then converted into DRs to be traded in the foreign markets. Similarly, DRs can be bought in the foreign market and converted into the underlying shares of the company, to be traded in the markets of the country in which the company is domiciled. Indian companies are permitted to raise equity capital in foreign currency in the form of issue of ordinary equity shares through depository receipts. Foreign companies are also allowed to raise equity capital from India through IDRs. SEBI has laid down the guidelines to be followed by companies for IDRs. These include the limit on the money raised by a company in India, one year lock-in on the conversion of IDRs into shares, the availability of IDRs to only resident Indian investors, etc. Several stock exchanges around the world \n\n*Source: NISM-Series-XV-Research Analyst Workbook - September 2026.pdf (Page 32)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_120_120",
    "question": "Explain Investors get to invest in international shares through domes as covered in NISM-Series-XV-Research Analyst Workbook - September 2026 (Page 33).",
    "answer": "### Investors get to invest in international shares through domes\n\n33 otherwise be unable to do because of several restrictions or administrative issues. Investors get to invest in international shares through domestic exchanges with their existing brokers and local currency. Holding DRs give investors the right to dividends and capital appreciation from the underlying shares, but no voting rights. However, issue of voting rights to DR holders is under consideration of SEBI at present. 2.2.7.4 Foreign Currency Convertible Bonds (FCCBs): FCCBs or Foreign Currency Convertible Bonds are foreign currency (usually dollar) denominated convertible debt securities issued by companies in international markets. These instruments are like convertibles with the only difference that these are generally optionally convertible and issued offshore in different denomination under guidelines as defined by Reserve Bank of India (RBI) from time to time. The payment of interest and repayment of principal (if happens) on these bonds is in foreign currency. However, once co\n\n*Source: NISM-Series-XV-Research Analyst Workbook - September 2026.pdf (Page 33)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_121_121",
    "question": "Explain These instruments still carry credit risk and accordingly rat as covered in NISM-Series-XV-Research Analyst Workbook - September 2026 (Page 34).",
    "answer": "### These instruments still carry credit risk and accordingly rat\n\n34 issuer). These instruments still carry credit risk and accordingly rated by credit rating agencies. Similarly, it should also be understood that when a typical uses such instruments for raising debt finance and to invest in CAPEX, then the amount left out for CAPEX would be extremely less, after investing for capital protection and buying the options to benefit from upside potential of equity securities. Therefore, it is better to engage an Investment Banker or Arranger who can create this structured product. 2.2.7.6 Commodity Linked Debentures (CLDs): Just like ELDs, CLDs are floating rate debt instruments whose interest is based on the returns of the underlying commodity asset. While the returns can be linked to any commodity, most of these papers globally are linked to precious metals – Gold and Silver. Like ELDs, the advantage of CLDs is that they provide the investor an opportunity to earn return from the commodity markets while protecting their initial capital. 2.2.7.7 Mortgag\n\n*Source: NISM-Series-XV-Research Analyst Workbook - September 2026.pdf (Page 34)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_122_122",
    "question": "Explain The remaining portion may be invested in other assets as perm as covered in NISM-Series-XV-Research Analyst Workbook - September 2026 (Page 35).",
    "answer": "### The remaining portion may be invested in other assets as perm\n\n35 of the value of their assets in completed and rent and/or income-generating properties. The remaining portion may be invested in other assets as permitted under the regulations and within the prescribed limits. With effect from 1 January 2026, investments made by Mutual Funds and Specialised Investment Funds (SIFs) in REITs are treated as investments in equity-related instruments. This classification was introduced by SEBI to facilitate enhanced participation by Mutual Funds and SIFs in REITs. b. InvITs: The SEBI (Infrastructure Investment Trusts) Regulations, 2014 (InvIT Regulations) provide a detailed framework for the registration and regulation of Infrastructure Investment Trusts (InvITs) in India. Like, REITs, an InvIT is constituted as a trust and has designated parties, including the sponsor(s), trustee, investment manager and project manager, with specified roles and responsibilities. As specified in the InvIT Regulations, at least 80% of the value of InvIT assets must be in\n\n*Source: NISM-Series-XV-Research Analyst Workbook - September 2026.pdf (Page 35)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_123_123",
    "question": "Explain Structure of Securities Market The market in which securities as covered in NISM-Series-XV-Research Analyst Workbook - September 2026 (Page 37).",
    "answer": "### Structure of Securities Market The market in which securities\n\n37 2.3 Structure of Securities Market The market in which securities are issued, purchased by investors, and subsequently transferred among investors is called the securities market. The securities market has two interdependent and inseparable segments: Primary Market: The primary market, also called the new issue market, is where issuers raise capital by issuing securities to investors. Fresh securities are issued in this market. Secondary Market: The secondary market facilitates trades in already-issued securities, thereby enabling investors to exit from an investment or new investors to buy the already existing securities. The primary market facilitates creation of financial assets, and the secondary market facilitates their marketability/tradability which makes these two segments of Financial Markets - interdependent and inseparable. We shall look at each of the markets in detail in the next section. Ways to Issue Securities 2.3.1 Primary Market As stated above, primary market is u\n\n*Source: NISM-Series-XV-Research Analyst Workbook - September 2026.pdf (Page 37)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_124_124",
    "question": "Explain Other investors can be issued the balance as covered in NISM-Series-XV-Research Analyst Workbook - September 2026 (Page 38).",
    "answer": "### Other investors can be issued the balance\n\n38 investors (investors investing less than or equal to Rs.2,00,000 in the issue) while utmost 50% can be allocated to qualified institutional investors. Other investors can be issued the balance. In 2009, SEBI also introduced the concept of anchor investor. Anchor investor means a qualified institutional buyer who makes an application for a value of ten crore rupees or more in a public issue made through the book building process. Anchor investors can be allocated up to 60% of the portion allocated to QIBs. Bidding for them opens one day before the IPO open for public subscription. However, the allocation price for anchor investors can be lower than the final issue price determined through the book building process. The volume and value of anchor subscriptions serve as an indicator of the quality of the offer. Follow on Public Offer (FPO) - When an already listed company makes either a fresh issue of securities to the public or an offer for sale to the public, it is called FPO. When a\n\n*Source: NISM-Series-XV-Research Analyst Workbook - September 2026.pdf (Page 38)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_125_125",
    "question": "Explain The requirements of SEBI as covered in NISM-Series-XV-Research Analyst Workbook - September 2026 (Page 39).",
    "answer": "### The requirements of SEBI\n\n39 The requirements of SEBI’s regulations with respect to a public issue do not apply to a private placement. A privately placed security can be listed on a stock exchange provided it meets the listing requirements of SEBI and the stock exchange. Private placement of securities can be done by a company irrespective of whether it has made a public offer of shares or not. Rights and Bonus Issues - Securities are issued to existing shareholders of the company as on a specific cut-off date, enabling them to buy more securities at a specific price (in case of rights) or without any consideration (in case of bonus). Both rights and bonus shares are offered in a particular ratio to the number of securities held by investors as on the record date. An investor who has been awarded right shares has three options: (i) Exercise the right (ii) Transfer the right to another investor or (iii) Let the rights lapse i.e., do nothing. On the other hand, in case of bonus, additional shares are conferred o\n\n*Source: NISM-Series-XV-Research Analyst Workbook - September 2026.pdf (Page 39)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_126_126",
    "question": "If we do the same calculations but now assume that the income will increase by 8% every year the Human Life Value will go down. Is this statement True or False?",
    "answer": "### NISM Reference (NISM Series-X-B_Investment Adviser Level 2)\n\n41 Table 2.1: Estimating Human Life Value Note: The discounting rate shown in the table is only upto 2 decimals. The calculations are based on the formula given in the table, whose result goes into several more decimals. The HLV calculations are relatively easy to calculate as it has only 2 basic assumptions – (i) by how much does the current income increase (the inflation rate of 6% in the above example) and (ii) what is the post-tax return on the sum assured (8% in the above example). Question 1: If we do the same calculations but now assume that the income will increase by 8% every year the Human Life Value will go down. Is this statement True or False? Answer: It is a False statement as the following calculations will show: Discounting rate is 0 as (1+8%)/(1+8%)-1 = 0 That means the HLV becomes Rs. 2,70,00,000 where discounting rate is 0, Nper is 27 and PMT is 10,00,000. In other words, where the rate of increase in income is assumed same as the post-tax return on investment, the HLV will always be equal to the current income multiplied by the number of years left for retirement.\n\n*Source: NISM Series-X-B_Investment Adviser Level 2.pdf (Page 42)*",
    "domain": "nism_sebi_investing",
    "status": "verified_trained"
  },
  {
    "id": "nism_127_127",
    "question": "Other things remaining equal the needs-based calculation for Life insurance requirements will be lower where the insured has a higher amount of investments. Is this statement True or False?",
    "answer": "### NISM Reference (NISM Series-X-B_Investment Adviser Level 2)\n\n44 *The calculation considers payment at the beginning of each year. This is indicated in excel by putting in ‘1’ in the PV function for the argument ‘Type’. Note: The amount of additional insurance taken along with the existing insurance cover and investment will be adequate to take care of the needs and the value of the corpus created will be drawn down completely by the end of the period. Question: Other things remaining equal the needs-based calculation for Life insurance requirements will be lower where the insured has a higher amount of investments. Is this statement True or False? Answer: This statement is true, as already mentioned in the example. Therefore, from the above discussion it is clear that the insurance requirement calculated as per the HLV method will always be higher or equal to the insurance requirement calculated as per the needs-based approach, as overall expenditure cannot exceed income. 2.3 Types of Life Insurance Products Life insurance policies can be categorized based on the benefit patterns. The payment of benefits from the policy, at death or on maturit\n\n*Source: NISM Series-X-B_Investment Adviser Level 2.pdf (Page 45)*",
    "domain": "nism_sebi_investing",
    "status": "verified_trained"
  },
  {
    "id": "nism_128_128",
    "question": "Explain Particulars Option 1 as covered in NISM Series-X-B_Investment Adviser Level 2 (Page 50).",
    "answer": "### Particulars Option 1\n\n49 Sr. No. Particulars Option 1 (Term Policy plus investment in Mutual Fund) Option 2 (Unit Linked Insurance Plan Type 2) future stage. insurance coverage stops. Even after 5 years, whilst investments can be discontinued insurance cannot be discontinued even if not needed. 2 Liquidity of investment portion No lock in period. There can be an exit load on the investment portion if money is withdrawn within 12/18 months. The investment portion is locked in till 5 years from inception date. 3 Risk in the Investment portion Mutual funds are available for whatever risk profile is required. Most Insurance companies will also have a variety of possible investment options that will meet with the risk profile of the client. 4 Movement between schemes of one provider to the schemes of another provider This is easily possible though there could be exit load and capital gains tax cost implications. This is not possible. 5 Movement between different schemes of the same provider This is easily possib\n\n*Source: NISM Series-X-B_Investment Adviser Level 2.pdf (Page 50)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_129_129",
    "question": "Explain There are several aspects to such professional management viz as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 41).",
    "answer": "### There are several aspects to such professional management viz\n\n41 the professional management of their investible funds. There are several aspects to such professional management viz. investing in line with the investment objective, investing based on adequate research, and ensuring that prudent investment processes are followed. Investing in the securities markets will require the investor to open and manage multiple accounts and relationships such as broking account, demat account and others. Mutual fund investment simplifies the process of investing and holding securities. The fund management function is not restricted to research and selection of securities to construct a portfolio of investments, but also to take care of various administrative tasks like collection of corporate benefits (for example interest payments, dividends, rights issues, buybacks, etc.), or follow up on the same. The calculation and publishing of NAV on a daily basis means that the accounting of the entire portfolio is done on a daily basis. The investor managing one’s \n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 41)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_130_130",
    "question": "Explain Mutual funds give the flexibility to an investor to organize as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 42).",
    "answer": "### Mutual funds give the flexibility to an investor to organize\n\n42 Mutual funds give the flexibility to an investor to organize their investments according to their convenience. Direct investments may require a much higher investment amount than what many investors may be able to invest. For example, an effectively diversified equity portfolio may require a large outlay. Mutual funds offer the same benefits at a much lower investment value since it pools small investments by multiple investors to create a large fund. Similarly, the Income Distribution cum Capital Withdrawal (IDCW) and growth options of mutual funds allow investors to structure the returns from the fund in the way that suits their requirements. Thus, investing through a mutual fund offers a distinct economic advantage to an investor as compared to direct investing in terms of cost saving. Transparency An investor is well served if relevant information is available on time. Availability of such information is critical for making an informed investment decision. The structure of the m\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 42)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_131_131",
    "question": "Explain Mutual funds offer options, whereby the investor can let the as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 43).",
    "answer": "### Mutual funds offer options, whereby the investor can let the\n\n43 be earned by the investor directly, then tax may have to be paid in the same financial year. Mutual funds offer options, whereby the investor can let the money grow in the scheme for several years. By selecting such options, it is possible for the investor to defer the tax liability. This helps investors to legally build their wealth faster than would have been the case if they were to pay tax on the income each year. Tax benefits Specific schemes of mutual funds such as Equity Linked Savings Schemes (ELSS) give investors the benefit of deduction of the amount subscribed up to Rs. 150,000 in a financial year under Section 80C of the Old Tax Regime, from their income that is liable to tax. This reduces their taxable income, and therefore the tax liability. Convenient Options The options offered under a scheme allow investors to structure their investments in line with their liquidity preference and tax position. There are also transaction conveniences like the ability to withdraw onl\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 43)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_132_132",
    "question": "Explain The investor can get a customized portfolio in case of PMS as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 44).",
    "answer": "### The investor can get a customized portfolio in case of PMS\n\n44 sold on his behalf. The investor can get a customized portfolio in case of PMS. On the other hand, a unit-holder in a mutual fund is just one of several thousand investors in a scheme. Once a unit-holder has bought into the scheme, investment management is left to the fund manager (within the broad parameters of the investment objective). Thus, the unitholder cannot influence what securities or investments the scheme would invest into. Choice Overload There are multiple mutual fund schemes offered by several mutual fund houses and multiple options within those schemes which makes it difficult for investors to choose between them. Greater dissemination of industry information through various media and availability of professional advisors or mutual fund distributors in the market helps investors handle this overload. In order to overcome this choice overload, SEBI has introduced the categorisation of mutual funds to ensure uniformity in characteristics of similar type of schemes laun\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 44)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_133_133",
    "question": "Explain Since post-NFO sale and purchase of units happen to or from c as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 46).",
    "answer": "### Since post-NFO sale and purchase of units happen to or from c\n\n46 investors who want to sell units will have to find a buyer for those units in the stock exchange. Since post-NFO sale and purchase of units happen to or from counter-party in the stock exchange–and not to or from the scheme–the unit capital of the scheme remains stable or fixed. Every close ended scheme, other than an equity linked savings scheme, shall be listed on a recognised stock exchange within such time period and subject to such conditions as specified by SEBI. Post-NFO, the sale and purchase transactions happen on the stock exchange between two different investors, and the fund is not involved in the transaction. Depending on the demand- supply situation for the units of the scheme on the stock exchange, the transaction price could be higher or lower than the prevailing NAV. Therefore, the transaction price is likely to be different from the NAV. Experience suggests that most of the time, the units trade at a discount to the NAV. This can be understood logically. The buyer \n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 46)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_134_134",
    "question": "Explain The market price also tracks the NAV very closely9 as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 47).",
    "answer": "### The market price also tracks the NAV very closely9\n\n47 liquidity issue. The market price also tracks the NAV very closely9. 9https://www.sebi.gov.in/legal/circulars/jul-2021/circular-on-intra-day-net-asset-value-nav-for-transactions-in-units-of exchange- traded-funds-directly-with-asset-management-companies_51520.html Box 2.1: Exchange Traded Funds (ETFs) Exchange Traded Funds (ETFs) are those mutual fund schemes that are traded on a stock exchange just like any other stock. These funds usually track an index or have a fixed portfolio strategy based on some index so they are passive in nature. In effect they are like a normal mutual fund but the only difference being that while an open-ended fund would have a single NAV at the end of the day at which all the transactions take place the situation is different for the ETF. Since the ETF is traded for the entire day, it gives multiple opportunities and prices at which the investor can either enter or exit the fund. This is similar to any other listed securities where there are multiple pri\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 47)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_135_135",
    "question": "Explain By the management of the portfolio Actively managed funds are as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 48).",
    "answer": "### By the management of the portfolio Actively managed funds are\n\n48 2.2.2 By the management of the portfolio Actively managed funds are funds where the fund manager has the flexibility to choose the investment portfolio, within the broad parameters of the investment objective of the scheme. Since this increases the role of the fund manager, the expenses for running the fund turn out to be higher. Investors expect actively managed funds to perform better than the market. Passive funds invest on the basis of a specified index; whose performance it seeks to track. Thus, a passive fund tracking the S&P BSE Sensex would buy only the shares that are part of the composition of the S&P BSE Sensex. The proportion of each share in the scheme’s portfolio would also be the same as the weightage assigned to the share in the S&P BSE Sensex. Thus, the performance of these funds tends to mirror the concerned index. They are not designed to perform better than the market. Such schemes are also called index schemes. Since the portfolio is determined by the index itse\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 48)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_136_136",
    "question": "Explain SEBI issued a circular on Categorization and Rationalization as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 49).",
    "answer": "### SEBI issued a circular on Categorization and Rationalization\n\n49 schemes are clearly distinct from one another, SEBI issued a circular on Categorization and Rationalization of Mutual Fund Schemes in 2026. The objective was to bring uniformity in the characteristics of similar type of schemes launched by different mutual fund houses so that the investor can objectively evaluate the schemes chosen for investment. Accordingly, there are five broad categories of mutual fund schemes. Within each category, there are many sub-categories. A. Equity Schemes (13 sub-categories) B. Debt Schemes (17 sub-categories) C. Hybrid Schemes (7 sub-categories) D. Life Cycle Funds E. Other Schemes (2 sub-categories) A. Equity schemes 1. Multi Cap Fund: An open-ended equity scheme investing across large cap, mid cap, small cap stocks. (See Box 2.2) As per SEBI, the Multi Cap Fund must have the minimum investment in equity and equity related instruments as 75 percent of total assets distributed in the following manner*:  Minimum investment in equity & equity related in\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 49)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_137_137",
    "question": "Explain In practice, the clearing corporation provides full novation as covered in NISM-Series-XV-Research Analyst Workbook - September 2026 (Page 41).",
    "answer": "### In practice, the clearing corporation provides full novation\n\n41 they are required to pay penalties. In practice, the clearing corporation provides full novation of contracts between buyers and sellers, which means it acts as buyer to every seller and seller to every buyer. As a result, the counter party risk is substantially reduced for the investors. Risk Management - In OTC transactions, counterparties are expected to take care of the credit risk on their own. In exchange traded world, the clearing corporation, as defined above, gives settlement guarantee of trades to the counterparties (all buyers and sellers). This exposes the clearing corporation to the risk of default by the buyers and sellers. To handle this risk, the clearing corporation charges various kinds of margins, most prominent among these margins are Initial or Upfront Margin, Peak Margin and Mark To Market (MTM) margins. Initial margin is a percentage of transaction value arrived at based on concept of “Value At Risk” philosophy and MTM margin is the notional loss which an outs\n\n*Source: NISM-Series-XV-Research Analyst Workbook - September 2026.pdf (Page 41)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_138_138",
    "question": "Explain Depository Participants are appointed by the depository with as covered in NISM-Series-XV-Research Analyst Workbook - September 2026 (Page 42).",
    "answer": "### Depository Participants are appointed by the depository with\n\n42 Depository Participants are appointed by the depository with the approval of SEBI. Public financial institutions, scheduled commercial banks, foreign banks operating in India with the approval of the Reserve Bank of India, state financial corporations, custodians, stock- brokers, clearing corporations /clearing houses, NBFCs and Registrar to an Issue and Share Transfer Agents complying with the requirements prescribed by SEBI, can be registered as a DP. Trading Members - Trading members or Stock Brokers are registered members of a Stock Exchange. They facilitate buy and sell transactions of investors on stock exchanges. All secondary market transactions on stock exchanges have to be essentially conducted through registered brokers of the stock exchange. Trading members can be individuals (sole proprietor), Partnership Firms or Corporate bodies, who are permitted to become members of recognized stock exchanges subject to fulfilment of minimum prudential requirements. Authorised Perso\n\n*Source: NISM-Series-XV-Research Analyst Workbook - September 2026.pdf (Page 42)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_139_139",
    "question": "Explain In case of a pay-out, the clearing member receives the amount as covered in NISM-Series-XV-Research Analyst Workbook - September 2026 (Page 43).",
    "answer": "### In case of a pay-out, the clearing member receives the amount\n\n43 exchange. In case of a pay-out, the clearing member receives the amount in their account with clearing bank, on pay-out day. Merchant Bankers - Merchant bankers are entities registered with SEBI and act as issue managers, investment bankers or lead managers. They help an issuer access the security market with an issuance of securities. They are single point contact for issuers during a new issue of securities. They evaluate the capital needs of issuers, structure an appropriate instrument, get involved in pricing the instrument and manage the entire issue process until the securities are issued and listed on a stock exchange. They engage and co-ordinate with other intermediaries such as registrars, brokers, bankers, underwriters and credit rating agencies in managing the issue process. Underwriters - Underwriters are intermediaries in the primary market who undertake to subscribe any portion of a public offer of securities which may not be bought by investors. They serve an importan\n\n*Source: NISM-Series-XV-Research Analyst Workbook - September 2026.pdf (Page 43)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_140_140",
    "question": "Explain Institutional Participants An investor is the backbone of the as covered in NISM-Series-XV-Research Analyst Workbook - September 2026 (Page 44).",
    "answer": "### Institutional Participants An investor is the backbone of the\n\n44 2.4.2 Institutional Participants An investor is the backbone of the securities market in any economy as the one lending surplus resources to companies for their productive activities. Investors in securities market can be broadly classified into Retail Investors and Institutional Investors. Institutional Investors comprise domestic financial institutions, Banks, Insurance Companies, Mutual Funds and Foreign Portfolio Investors. Some of them are defined here in brief: Foreign Portfolio Investors (FPIs) - A Foreign Portfolio investor (FPI) is an entity established or incorporated outside India that proposes to make investments in India. These international investors must register with the regulator - Securities and Exchange Board of India (SEBI) to participate in the Indian Securities Market. P-Note Participants - Participatory Notes (P-Notes or PNs) are instruments issued by SEBI registered foreign portfolio investors to overseas investors, who wish to invest in the Indian stock mark\n\n*Source: NISM-Series-XV-Research Analyst Workbook - September 2026.pdf (Page 44)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_141_141",
    "question": "Explain Pension funds are commonly run by a financial intermediary fo as covered in NISM-Series-XV-Research Analyst Workbook - September 2026 (Page 45).",
    "answer": "### Pension funds are commonly run by a financial intermediary fo\n\n45 Pension funds are commonly run by a financial intermediary for the company and its employees, although some larger corporations operate their pension funds in-house. Pension funds control relatively large amount of capital and are some of the largest institutional investors. Venture Capital Funds - A venture capital fund refers to a pooled investment vehicle like mutual fund but with mandate to invest money in enterprises that are in the early stage of development but with the potential of long-term growth. The longer gestation period and higher risk of failure make it difficult for such companies to access conventional sources of finance, such as banks and the capital markets. Venture capitalists bring managerial and technical expertise as well along with capital to their investee companies. Private Equity Firms - Private equity is a term used to define funding available to companies in the early stages of growth, expansion or buy-outs. Investee companies may be privately held or p\n\n*Source: NISM-Series-XV-Research Analyst Workbook - September 2026.pdf (Page 45)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_142_142",
    "question": "Explain SEBI categorizes AIFs into three categories as covered in NISM-Series-XV-Research Analyst Workbook - September 2026 (Page 46).",
    "answer": "### SEBI categorizes AIFs into three categories\n\n46 SEBI categorizes AIFs into three categories: Category I AIF: These refer to AIFs which invest in start-up or early-stage ventures or social ventures or SMEs or infrastructure or other sectors or areas which the government or regulators consider as socially or economically desirable. These include venture capital funds (including angel funds), SME Funds, social venture funds, infrastructure funds, etc. Category III AIF: These refer to those that use complex investment strategies including use of leverage and derivatives. Hedge funds, PIPE Funds, etc. are registered as Category III AIFs. Category II AIF: AIFs which do not fall in Category I and III and which do not undertake leverage or borrowing (other than to meet day-to-day operational requirements) are categorized under Category II AIFs. Various types of funds such as real estate funds, private equity funds, funds for distressed assets, etc. are registered as Category II AIFs. Investment Advisers - Investment advisers work with in\n\n*Source: NISM-Series-XV-Research Analyst Workbook - September 2026.pdf (Page 46)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_143_143",
    "question": "Explain Kinds of Transactions We may undertake several kinds of trans as covered in NISM-Series-XV-Research Analyst Workbook - September 2026 (Page 49).",
    "answer": "### Kinds of Transactions We may undertake several kinds of trans\n\n49 2.5 Kinds of Transactions We may undertake several kinds of transactions in the securities market ranging from immediate settlement to distant settlement. Transaction types also vary based on transactions in the exchange traded stock market or outside the exchange traded stock market (called OTC Trades). A brief description about different kinds of transaction is given below: 2.5.1 Cash, Tom and Spot Trades/Transactions Cash trades are the trades where settlement (payment and delivery) occurs on the same trading day (T+0, where 0 defines the time gap in days between trade day and settlement day). Cash trades in Financial Markets are unusual as most contracts are settled between two to three days from the date of trade, though Indian stock exchanges have moved for all stocks into T+1 settlement cycle. The beta version of the T+0 rolling settlement cycle on has also been introduced on an optional basis in addition to the existing T+1 settlement cycle in Equity Cash Markets for a set o\n\n*Source: NISM-Series-XV-Research Analyst Workbook - September 2026.pdf (Page 49)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_144_144",
    "question": "Explain Moreover, the beta of this portfolio may be different from th as covered in 12 NISM-Series-VIII Equity Derivatives Certification Examination (Page 53).",
    "answer": "### Moreover, the beta of this portfolio may be different from th\n\n52 that includes just 10 stocks. Moreover, the beta of this portfolio may be different from that of the index. Hence, a 1:1 hedge ratio is not appropriate for this situation. To find the number of contracts of index futures required for hedging this portfolio’s risk, the hedge ratio is calculated as follows: Number of contracts for hedging portfolio risk = Vp * βp / Vi Vp: Value of the portfolio Βp: Beta of the portfolio Vi: Value of index futures contract Value of index futures contract or contract size = futures index level * contract multiplier. For simplification purpose, beta of futures index vis-a-vis spot index is taken as one. Hedge against the systematic risk mainly depends upon the relationship of the portfolio with the index, which is measured by beta. A portfolio has different relationships with different indices used for hedge. Hence, the hedge ratio would change with the change in the index. Further, there is an assumption that the past relationship between the stock’s or\n\n*Source: 12 NISM-Series-VIII Equity Derivatives Certification Examination.pdf (Page 53)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_145_145",
    "question": "Explain Tax Saver Fund as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 51).",
    "answer": "### Tax Saver Fund\n\n51 cap scheme. 12. ELSS – Tax Saver Fund: An open-ended equity linked saving scheme with a statutory lock- in of 3 years and tax benefit. The minimum investment in equity and equity related instruments shall be 80 percent of total assets (in accordance with Equity Linked Saving Scheme, 2005 notified by the Ministry of Finance). 13. Flexi-cap Fund: An open-ended equity scheme where the minimum investment in equity and equity related assets are 65% of the total assets. This would be a dynamic fund where there can be investment across large cap, mid cap as well as small cap stocks.12 In the equity category schemes, Mutual Funds may invest residual portion in equity, money market instruments and other liquid instruments, gold and silver instruments as permitted by SEBI and in InvITs, subject to the ceilings laid out in MF regulations with respect to the respective asset class. B. Debt schemes 1. Overnight Fund: An open-ended debt scheme investing in overnight securities. The investment is \n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 51)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_146_146",
    "question": "Explain Macaulay duration of the portfolio being between 3 years to 4 as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 52).",
    "answer": "### Macaulay duration of the portfolio being between 3 years to 4\n\n52 money market instruments with Macaulay duration of the portfolio being between 3 years to 4 years. Portfolio Macaulay duration under anticipated adverse situation is 1 year to 4 years. 8. Medium to Long Term Fund: An open-ended medium-term debt scheme investing in debt and money market instruments with Macaulay duration of the portfolio between 4 years and 7 years. Portfolio Macaulay duration under anticipated adverse situation is 1 year to 7 years. 9. Long Term Fund: An open-ended debt scheme investing in debt and money market instruments with Macaulay duration of the portfolio greater than 7 years. 10. Dynamic Term Fund: An open-ended dynamic debt scheme investing across duration. 11. Corporate Bond Fund: An open-ended debt scheme predominantly investing in AA+ and above rated corporate bonds. The minimum investment in corporate bonds shall be 80 percent of total assets (only in AA+ and above rated corporate bonds). 12. Credit Risk Fund: An open-ended debt scheme investing in belo\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 52)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_147_147",
    "question": "Explain Such a portfolio construction gives more clarity to investors as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 55).",
    "answer": "### Such a portfolio construction gives more clarity to investors\n\n55 on the investment options. Such a portfolio construction gives more clarity to investors on the likely returns if they stay invested in the scheme until its maturity (though there can be no guarantee or assurance of such returns). This helps them compare the risk and returns of the scheme with alternative investments. Target Maturity Funds (TMF) are a type of debt mutual fund in India that offer a unique investment strategy. These funds are designed to mature on a specific date, typically ranging from 2 to 14 years, allowing investors to plan their financial goals accordingly. TMFs invest in bonds with matching maturities, minimizing reinvestment risk and providing predictable returns. They are ideal for investors seeking low-risk, income-generating investments with a defined horizon, such as retirement planning or children's education. Additionally, TMFs provide liquidity through listing on stock exchanges, allowing investors to exit before the maturity date if needed. In the last \n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 55)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_148_148",
    "question": "Explain SEBI Circular issued on 2 May 2008 as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 56).",
    "answer": "### SEBI Circular issued on 2 May 2008\n\n56 assets in cities mentioned in accordance with the SEBI Circular issued on 2 May 2008.These funds are closed-end funds and have to be listed on a stock exchange. Other real estate and infrastructure investment instruments allowed by SEBI are Real Estate Investment Trusts (REITs) and Infrastructure Investment Trusts (InvITs). However, these two are not mutual fund schemes. (See Box 2.2) Environmental, Social and Governance (“ESG”) Investing15 SEBI has introduced a separate sub-category for ESG investments under the thematic category of Equity schemes. Any scheme under the ESG category can be launched with one of the following strategies: a. Exclusion b. Integration c. Best-in-class & Positive Screening d. Impact investing e. Sustainable objectives f. Transition or transition related investments Moneys collected under ESG schemes shall be invested in the manner as specified by the Board from time to time. 15 Candidates may read more about ESG Investing in MF at: https://www.sebi.gov.in\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 56)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_149_149",
    "question": "Explain New types of funds There is an increase in the variation seen as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 57).",
    "answer": "### New types of funds There is an increase in the variation seen\n\n57 2.2.5 New types of funds There is an increase in the variation seen in the kinds of funds that are being launched by mutual fund houses. Some of these variants are discussed below. Smart Beta Fund Smart beta funds are an extension of index or Exchange Traded Funds (ETFs) as they change the basis of the exposure in the portfolio to the index using alternative strategies. For example, a fund that tracks an index will have the same exposure as the index and this would mean weightage by market capitalisation. Smart beta strategies rely less on market cap and this could include things like equal weightage or exposure based on additional parameters. The whole idea of smart beta funds is to improve returns. Increase diversification and reduce risk. Quant Funds Quant funds rely on data analysis and numbers usually undertaken by machines to select the securities in the portfolio. There are pre-determined models that are created and these are derived through analysis of past data. The model t\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 57)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_150_150",
    "question": "Explain Investment strategies under SIF The following investment stra as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 58).",
    "answer": "### Investment strategies under SIF The following investment stra\n\n58 Investment strategies under SIF The following investment strategies shall be permitted to be launched under SIF, at this stage: A. Equity Oriented Investment Strategies a. Equity Long-Short Fund Under this strategy the minimum investment in equity and equity related instruments should be 80% and the maximum short exposure through unhedged derivative positions in equity and equity related instruments would be 25%. It could be an open ended/interval equity investment strategy investing in listed equity and equity related instruments including limited short exposure in equity through derivative instruments. b. Equity Ex-Top 100 Long-Short Fund Under this strategy, a minimum of 65% of NAV must be invested in equity and equity related instruments of stocks excluding the top 100 stocks by market capitalisation. The short exposure through unhedged derivative positions in equity and equity related instruments of other than large cap stocks would be restricted to a maximum of 25% of NAV. The\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 58)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_151_151",
    "question": "Explain Both the above strategies would be interval schemes as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 59).",
    "answer": "### Both the above strategies would be interval schemes\n\n59 maximum short exposure through unhedged derivative positions in debt instruments would be restricted to 25% of the NAV. Both the above strategies would be interval schemes. The AMCs may allow redemption from the scheme once a week or any lesser frequency. C. Hybrid Investment Strategies a. Active Asset Allocator Long-Short Fund This would be an interval scheme. The investment strategy would be to dynamically invest across equity, debt, equity derivatives, debt derivatives, commodity derivatives, REITs and InvITs. The maximum short positions in equity derivatives and debt derivatives would be restricted to 25% of the NAV. b. Hybrid Long-Short Fund This would also be an interval scheme with an investment strategy to take exposure into equity securities, debt securities, equity derivatives and debt derivatives. The scheme can take short exposure in equity and debt through unhedged derivative positions. The scheme would be required to invest a minimum of 25% each in equity securities an\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 59)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_152_152",
    "question": "Explain Hedging- Hedging is an act of buying an asset as covered in NISM-Series-XV-Research Analyst Workbook - September 2026 (Page 53).",
    "answer": "### Hedging- Hedging is an act of buying an asset\n\n53 Hedging- Hedging is an act of buying an asset/contract to offset potential losses that may be incurred due to holding an existing investment/asset. Hedging can be undertaken by using a variety of financial instruments, including forward/futures contracts, swaps, options etc. A hedged position is expected to result into a no gain or no loss situation. This is because a gain on the existing asset/investment is expected to be offset or squared-off by a loss in the value hedge asset/contract. Unlike speculators hedgers are not motivated by profits, rather they are motivated to avoid losses. Arbitrage- Arbitrage is the simultaneous purchase and sale of an asset in an attempt to profit from discrepancies in their prices in two different markets. Buying a stock in the spot market and simultaneously selling that in the futures market to benefit from the price differential is an example of an arbitrage transaction. An important point to understand is that in an efficient market, arbitrage op\n\n*Source: NISM-Series-XV-Research Analyst Workbook - September 2026.pdf (Page 53)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_153_153",
    "question": "Explain Nifty options expiring on May 11, May 18, June 1 and June 8, as covered in 12 NISM-Series-VIII Equity Derivatives Certification Examination (Page 63).",
    "answer": "### Nifty options expiring on May 11, May 18, June 1 and June 8,\n\n62 Nifty options expiring on May 11, May 18, June 1 and June 8, in addition to the monthly option contracts expiring on May 25, June 29 and July 27. Index options are also available for three quarterly expiries (March, June, September and December cycle). The exchanges also make available long-term index options having 8 half-yearly expiries (following the June-December cycle) after the three quarterly expiries. Expiration Date: The day on which a derivative contract ceases to exist is known as the expiration date. It is the last trading date/day of the contract. The Nifty and Bank Nifty option contracts expire on the last Tuesday of the expiry month (or, on the previous trading day, if the last Tuesday is a trading holiday). BSE and NSE decides the contract expiry day of various indices offered by them and the same is subject to change after due notice to market participants. One must see the product specification of various indices offered by BSE and NSE to ascertain their monthly/ w\n\n*Source: 12 NISM-Series-VIII Equity Derivatives Certification Examination.pdf (Page 63)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_154_154",
    "question": "Explain CHAPTER 3 as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 62).",
    "answer": "### CHAPTER 3\n\n62 CHAPTER 3: LEGAL STRUCTURE OF MUTUAL FUNDS IN INDIA 3.1 Structure of Mutual Funds in India SEBI (Mutual Fund) Regulations, 2026 define “mutual fund” as “mutual fund” means a fund established in the form of a trust granted registration under regulation 3 and which raises monies through the sale of units to the public under one or more schemes for investing in securities, money market instruments, gold or gold related instruments, silver or silver related instruments and such other assets and instruments as may be specified by SEBI.”The firm must set up a separate Asset Management Company (AMC) to run a mutual fund business. Key features of a mutual fund that flows from the definition above are:  It is established as a trust  It raises money through the sale of units to the public or a section of the public  The units are sold under one or more schemes  The schemes invest in securities (including money market instruments) or gold or gold-related instruments or silver or silver rel\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 62)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_155_155",
    "question": "Explain The Trust acts through its trustees as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 63).",
    "answer": "### The Trust acts through its trustees\n\n63  The Trust acts through its trustees. Therefore, the role of protecting the interests of the beneficiaries (investors / unit-holders) is that of the Trustees. The first trustees are named in the Trust Deed, which also prescribes the procedure for a change in Trustees.  To perform the trusteeship role, either individuals may be appointed as trustees or a Trustee company may be appointed. When individuals are appointed as trustees, they are jointly referred to as ‘Board of Trustees’. A trustee company functions through its Board of Directors.  Day to day management of the schemes is handled by an Asset Management Company (AMC). The AMC is appointed by the sponsor or the Trustees.  The trustees execute an investment management agreement with the AMC, setting out its responsibilities.  Although the AMC manages the schemes, custody of the assets of the scheme (securities, gold, gold-related instruments, real estate assets & silver or silver related instruments) is with a Custodian, \n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 63)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_156_156",
    "question": "Explain The sponsor should be a fit and proper person for this kind o as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 64).",
    "answer": "### The sponsor should be a fit and proper person for this kind o\n\n64 contribution of the sponsor in the asset management company and ensure that in case of change in control of the existing asset management company due to acquisition of shares, the positive liquid net worth of the sponsor or funds tied up by the sponsor is to the extent of aggregate par value or market value of the shares proposed to be acquired, whichever is higher; and  have net profit after providing for depreciation, interest and tax in each of the immediately preceding five years; and  have average net annual profits after depreciation, interest and tax during the immediately preceding five years of at least rupees 10 crore.  The sponsor should be a fit and proper person for this kind of operation. Association of Mutual Funds in India’s (AMFI) website21 lists the names of all the Asset Management Companies, which are members of AMFI, in terms of the category of the sponsor, viz., Banks, Institutions, Private sector, etc. Within banks, there are predominantly Indian joint vent\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 64)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_157_157",
    "question": "Explain SEBI expects Trustees to perform a key role in ensuring legal as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 65).",
    "answer": "### SEBI expects Trustees to perform a key role in ensuring legal\n\n65 company. SEBI expects Trustees to perform a key role in ensuring legal compliances and protecting the interest of investors. The rights and responsibilities of Trustees, as per SEBI MF Regulations 2026 are: 1. Appointment and termination of asset management company 2. Addressing conflict of interest and broker empanelment 3. Regulatory compliance and trustee responsibilities 4. Trustee oversight for investor interests 5. Additional trustee oversight 6. The trustees shall also exercise due diligence on such matters as may be specified by the Board. 3.2.3 Mutual Fund Trust A mutual fund is constituted in the form of a trust and the instrument of trust is in the form of a deed, duly registered under the provisions of the Indian Registration Act, 1908 (16 of 1908), executed by the sponsor in favour of the trustees named in such an instrument. 3.2.4 Asset Management Company Day to day operations of a mutual fund is handled by the AMC. The sponsor trustees shall appoint the AMC with the a\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 65)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_158_158",
    "question": "Explain The asset management company need to have a net-worth of not as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 66).",
    "answer": "### The asset management company need to have a net-worth of not\n\n66 management company. The asset management company need to have a net-worth of not less than rupees fifty crore deployed in assets as may be specified by the Board to be effective from January 01, 2024. The net-worth of the asset management company as required must be maintained on a continuous basis and it is the responsibility of the sponsor to ensure the same. A change in the control of the AMC directly or indirectly can be made only with the prior approval of the trustees and SEBI. A written communication about the change in the control of the AMC is sent to each unitholder (for those unitholders whose e-mail IDs are registered with the mutual funds, the communication can be sent through e-mail) and an advertisement is given in one English daily newspaper having nationwide circulation and, in a newspaper, published in the language of the region where the Head Office of the mutual fund is situated. The unitholders are given the option to exit on the prevailing Net Asset Value (NAV)\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 66)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_159_159",
    "question": "Explain Fund management Fund management is the most critical function as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 68).",
    "answer": "### Fund management Fund management is the most critical function\n\n68 3.3.2 Fund management Fund management is the most critical function in an Asset Management Company. It is at the core of the value proposition offered by the firm. The main function of this team is to invest the investors’ money in line with the stated objective of the scheme and to manage the same effectively. Normally, the team can be broken into three sub-teams, viz., the analysts, the fund managers, and the dealers. The analysts analyse various opportunities, be it individual securities, or sectors, or the state of the markets, or the economy. Some of them may analyse the stock markets, whereas some may analyse debt markets. Within debt markets, some may evaluate credit opportunities, whereas some may analyse the interest rate movements. Their job is to identify investment opportunities. The fund managers evaluate the opportunities presented to them by the analysts, the brokers, and other research firms. They may also identify opportunities by themselves. The performance of the \n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 68)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_160_160",
    "question": "Explain Sales and Marketing Team This team reaches out to the investo as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 69).",
    "answer": "### Sales and Marketing Team This team reaches out to the investo\n\n69 areas of exposure—namely, investment risk, compliance risk, operational risk, and cyber security. 3.3.4 Sales and Marketing Team This team reaches out to the investors through mass media, marketing campaigns and through a distribution channel. Their major responsibilities include branding, advertising, management of various events, and distribution of mutual fund products through various distribution channels. Mostly, it is this team that would interact with the mutual fund distributors, and take care of relationship management and engagement. This team also helps in the growth of the distribution network through various interactions and training programs. 3.3.5 Other functions These functions are largely supported functions to run the AMC operations smoothly. These include Finance/Accounts, Administration, Human Resources and Development (HRD), Information Technology. They perform various tasks that ensure smooth functioning of the AMC, as well as improve customer experiences.  Th\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 69)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_161_161",
    "question": "Explain The appointment of RTA is done by the AMC as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 70).",
    "answer": "### The appointment of RTA is done by the AMC\n\n70 capital of the scheme to reflect these transactions, updating the information in the individual records of the investor, called folios, keeping the investor updated about the status of their investment account and information related to the investment. The appointment of RTA is done by the AMC. It is not compulsory to appoint an RTA. The AMC can choose to handle this activity in-house. All RTAs need to register with SEBI. 3.4.3 Auditors Auditors are responsible for the audit of accounts. Accounts of the mutual fund schemes need to be maintained independently of the accounts of the AMC. The auditor appointed to audit the mutual fund scheme accounts needs to be different from the auditor of the AMC. While the scheme auditor is appointed by the Trustees, the AMC auditor is appointed by the AMC. 3.4.4 Distributors Distributors have a key role in selling suitable types of mutual fund schemes to their clients/investors. A distributor can be empaneled with more than one AMCs. Distributors \n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 70)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_162_162",
    "question": "Explain Leverage and Debt Counselling Investment Advisers need to con as covered in NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026 (Page 68).",
    "answer": "### Leverage and Debt Counselling Investment Advisers need to con\n\n68 4.3 Leverage and Debt Counselling Investment Advisers need to consider various aspects when they are advising clients on debt as this can have a big role in the kind of financial behaviour that is witnessed. Many factors will vary for a client and each of these needs to be taken into consideration when a specific plan is put forward. Some of the factor here includes the following: 4.3.1 Purpose of the debt Debt or loan should ideally be taken for acquiring appreciating assets such as real estate. Some debt may be recommended to meet an expense that will increase the value of an asset, say an education loan to upskill, so that the income generating ability of the person goes up. Financing risky or volatile investment propositions with debt may entail high risk and may put the entire financial security of the individual or household at risk. Margin financing for stock market investing is one such investment. A fall in the value of the investment will magnify the loss since the cost of\n\n*Source: NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026.pdf (Page 68)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_163_163",
    "question": "Explain Basics of Option Pricing and Option Greeks Option pricing fun as covered in 12 NISM-Series-VIII Equity Derivatives Certification Examination (Page 75).",
    "answer": "### Basics of Option Pricing and Option Greeks Option pricing fun\n\n74 4.7 Basics of Option Pricing and Option Greeks Option pricing fundamentals In our above examples, we have seen that call option premium is Rs. 95 and put option premium is Rs. 150. The question is: from where did we get these values? On what basis did market participants arrive at these values of the premiums? What are the parameters that affect these values? Are these fixed by the stock exchanges or by SEBI? The answer lies in understanding what affects options. Prices are never fixed by stock exchanges or SEBI or anybody for that matter. In fact, price discovery is a very critical and basic component of markets. Stock exchanges only provide a platform where buyers and sellers meet, and SEBI’s role is to ensure smooth functioning of our markets. Any option’s value increases or decreases depending upon different variables. Each variable has its impact on an option. The impact can be the same or different for a call and a put option. As explained in the earlier section, the option pr\n\n*Source: 12 NISM-Series-VIII Equity Derivatives Certification Examination.pdf (Page 75)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_164_164",
    "question": "Explain Option Greeks Option premiums change with changes in the fact as covered in 12 NISM-Series-VIII Equity Derivatives Certification Examination (Page 77).",
    "answer": "### Option Greeks Option premiums change with changes in the fact\n\n76 result in an increase in the value of a call option and a decrease in the value of a put option. Option Greeks Option premiums change with changes in the factors that determine option pricing i.e., factors such as strike price, volatility, term to maturity, etc. The sensitivities most commonly tracked in the market are known collectively as “Greeks” represented by Delta, Gamma, Theta, Vega and Rho. Delta (δ or ∆) The most important of the ‘Greeks’ is the option’s “Delta”. This measures the sensitivity of the option value to a given small change in the price of the underlying asset. It may also be seen as the speed with which an option moves with respect to price of the underlying asset. Delta = Change in option premium/ Unit change in price of the underlying asset. Delta for call option buyer is positive. This means that the value of the contract increases as the underlying price rises. To that extent it is rather like a long or ‘bull’ position in the underlying asset. Delta for cal\n\n*Source: 12 NISM-Series-VIII Equity Derivatives Certification Examination.pdf (Page 77)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_165_165",
    "question": "Explain Change in an option delta as covered in 12 NISM-Series-VIII Equity Derivatives Certification Examination (Page 78).",
    "answer": "### Change in an option delta\n\n77 Gamma = Change in an option delta / Unit change in price of underlying asset Gamma works as an acceleration of the delta, i.e. it signifies the speed with which an option will go either in-the-money or out-of-the-money due to a change in price of the underlying asset. For instance, if a call option has a delta of 0.50 and a gamma of 0.08, it means that a small increase of say, 1 rupee, in the price of the stock will cause the option delta to change by 0.08. Thus, the new call delta will be 0.58. Theta (θ) Theta is the measure of an option’s sensitivity to time decay. Theta is the change in option price given a one-day decrease in time to expiration. It is a measure of time decay. Theta is generally used to gain an idea of how time decay is affecting your option positions. Theta = Change in an option premium / Change in time to expiry For example, if a call option with 5 days to expiry has a theta of 1.2, it means that the option price will decline by Rs.1.20 for each day till the op\n\n*Source: 12 NISM-Series-VIII Equity Derivatives Certification Examination.pdf (Page 78)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_166_166",
    "question": "Explain The Binomial Pricing Model The binomial option pricing model as covered in 12 NISM-Series-VIII Equity Derivatives Certification Examination (Page 79).",
    "answer": "### The Binomial Pricing Model The binomial option pricing model\n\n78 The Binomial Pricing Model The binomial option pricing model was developed by William Sharpe in 1978. It has proved over time to be the most flexible, intuitive and popular approach to option pricing. The binomial model represents the price evolution of the option’s underlying asset as the binomial tree of all possible prices at equally-spaced time steps from today under the assumption that at each step, the price can only move up and down at fixed rates and with respective simulated probabilities. This is a very accurate model as it is iterative, but its implementation is complex and time consuming. The Black & Scholes Model The Black & Scholes model was published in 1973 by Fisher Black and Myron Scholes. It is one of the most popular, relatively simple and fast modes of calculation. Unlike the binomial model, it does not rely on calculation by iteration. This model is used to calculate a theoretical call price (ignoring the dividends paid during the life of the option) using the \n\n*Source: 12 NISM-Series-VIII Equity Derivatives Certification Examination.pdf (Page 79)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_167_167",
    "question": "Explain Through this kind of mix of constituents and specialized serv as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 71).",
    "answer": "### Through this kind of mix of constituents and specialized serv\n\n71 collection and payment of funds for the schemes. Through this kind of mix of constituents and specialized service providers, most mutual funds maintain high standards of service and safety for investors. While banks play a big role in facilitating mutual fund transactions, a new category of players have made an entry – the payment aggregators. There are some payment gateway providers, digital wallets, and payment banks. All these players facilitate the transactions by allowing investors to buy mutual fund units. 3.4.6 KYC Registration Agencies It is mandatory for all investors in the securities market, including the mutual fund investors, to be KYC (Know Your Customer) compliant under the provisions of the Prevention of Money Laundering Act. The KYC process (covered in detail later in the book) involves establishing the identity and the address of the investor. If the investor has to go through the KYC process with each mutual fund, then it would become a repetitive process. SEBI is\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 71)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_168_168",
    "question": "Explain In case of Fixed Maturity Plans as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 72).",
    "answer": "### In case of Fixed Maturity Plans\n\n72 which is also a function of the credit rating assigned by these agencies. In case of Fixed Maturity Plans (FMPs), the AMC is allowed to disclose the proposed rating profile of the scheme before the portfolio is constructed. It is then mandatory to invest in debt securities only within the proposed rating profile, or less risky papers (higher credit rating than proposed). Thus, credit rating agencies assume an important role in case of debt mutual funds. However, as per SEBI MF regulations, the MFs are required to disclose riskometer and the risk matrix which captures risks associated with the schemes. 3.4.9 Depositories and the Depository Participants A depository is an institution, which holds the securities in dematerialised or electronic form on behalf of the investors. Initially, depositories held only equity shares on behalf of the investors, later other securities including debt securities and mutual fund units were also dematerialised. Investors have the option of holding the\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 72)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_169_169",
    "question": "Explain These applications make the process simple to execute and thi as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 73).",
    "answer": "### These applications make the process simple to execute and thi\n\n73 the internet and mobile based applications have helped to reduce paperwork and reduce transaction related errors. These applications make the process simple to execute and this increases the comfort level of investors to transact. Execution Only Platforms (EOP)23 SEBI has described the functions of Execution Only Platforms. An EOP for facilitating transactions in direct plans of schemes of Mutual Funds means, “Any digital or online platform which facilitates transactions such as subscription, redemption and switch transactions in direct plans of schemes of Mutual Funds”. The platforms provided by SEBI registered Investment Advisors and Stock Brokers to their advisory or broking clients shall not be covered under the EOP framework. No entity shall operate as an EOP without obtaining registration from SEBI or the AMFI, as the case may be and, in the manner, specified. Two categories of EOPs have been defined. Category 1 EOP shall obtain registration from AMFI. The entity shall be a bo\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 73)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_170_170",
    "question": "Explain Chapter 3 as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 75).",
    "answer": "### Chapter 3\n\n75 Chapter 3: Sample Questions 1. Mutual funds are constituted as ‘Trusts’ in India. Who are the beneficiaries of the trust? a. The employees of the Asset Management Company b. The mutual fund distributors c. Unitholders d. Trustees of the mutual fund 2. Whose job is it to track the various corporate actions like a bonus, dividend, or rights issues in companies where the mutual fund scheme has invested? a. Registrar and Transfer Agency b. Custodian c. Auditors of the Asset Management Company d. Unitholders 3. AMFI is: a. An association of the MF AMCs in India b. Self-Regulatory Organisation (SRO) of MF AMCs in India c. Regulator for MF AMCs in India d. An association of MF distributors in India 4. For valuation of debt securities for MF NAV, the approved agency is a. AMFI b. NSE c. CRISIL and ICRA d. BSE 5. Investment of funds pooled from unit-holders is the responsibility of: a. Asset Management Company b. Trustees c. Custodian d. RTA\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 75)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_171_171",
    "question": "Explain CHAPTER 4 as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 76).",
    "answer": "### CHAPTER 4\n\n76 CHAPTER 4: LEGAL AND REGULATORY FRAMEWORK 4.1 Role of Regulators in India At a broad level, the regulations in financial markets are driven by the need to safeguard the interests of the consumers of various financial products and services, as well as to ensure a regulated development of the financial markets, which is essential for the growth of the economy. Currently, there are four regulators, viz., 1. Reserve Bank of India (RBI) that regulates the banking system, as well as money markets; 2. Securities and Exchange Board of India (SEBI) that regulates the securities markets; 3. Insurance Regulatory and Development Authority of India (IRDAI) that regulates the insurance market; and 4. Pension Fund Regulatory and Development Authority of India (PFRDA) that regulates the pension market. These regulators come under the purview of the Ministry of Finance. 4.2 Role of Securities and Exchange Board of India As mentioned earlier, securities24 markets in India are regulated by the Securit\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 76)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_172_172",
    "question": "Explain The regulations cover three important aspects to achieve the as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 77).",
    "answer": "### The regulations cover three important aspects to achieve the\n\n77 The regulations cover three important aspects to achieve the above objectives:  Disclosures by issuers of securities, e.g., companies that issue shares or debentures, and mutual funds that issue mutual fund units  Efficiency of transactions in the securities markets  Low transaction costs Apart from the above, various other areas also warrant regulations, such as:  Deliberate speculation in stock markets  Insider trading  Excessive risks taken by mutual funds  Inadequate collateral by issuers of debt securities If such activities are unchecked, the trust of the investors would be lost in the functioning of the markets, which eventually may lead to drying up of precious financial resources. This would further dry up the investment activity, or channeling of household savings in capital markets that the economy needs for growth. 4.2.1 Regulatory reforms by SEBI SEBI issued the mutual fund regulations initially in 1996, which was replaced by the Mutual Fund Regulation 2026. Sinc\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 77)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_173_173",
    "question": "Explain On the other hand, a Total Returns index considers all divide as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 78).",
    "answer": "### On the other hand, a Total Returns index considers all divide\n\n78 constituents. On the other hand, a Total Returns index considers all dividends/interest payments that are generated from the basket of components that make up the index in addition to the capital gains. The cash flows are presumed to be notionally reinvested on their ex-date into the basket of underlying components that make up the index. A mutual fund scheme takes into consideration, capital gains as well as the dividend earnings/interest income of the instruments in which it has invested while calculating the return generated by the scheme. TRI is more appropriate as a benchmark to compare the performance of mutual fund schemes. Therefore, SEBI stipulated that all Mutual Fund schemes be benchmarked against Total Return Indices. 1A. Registration These cover various aspects of registration of key players, viz., asset management company, sponsor, trustees. The regulations also cover various scenarios including merger of AMCs, change in management of the same, etc. 2. Conversion and c\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 78)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_174_174",
    "question": "Explain New products These regulations govern the new product categor as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 79).",
    "answer": "### New products These regulations govern the new product categor\n\n79 3. New products These regulations govern the new product categories that may be approved from time to time. For example, in the recent past, there have been product launches under new categories such as Infrastructure Debt Funds and ESGs. 4. Risk management system Mutual funds are repositories of a large volume of client data. Also, huge sums of money are involved in investment through mutual funds. Therefore, robust operational risk management systems are warranted and SEBI has issued detailed guidelines for governance of these aspects. SEBI regulations and circulars also mandate exposure limits for investments by mutual fund schemes to ensure that investors get a diversified portfolio and the schemes remain true-to-label. These regulations also cover creation of segregated portfolios in the event of any credit event in debt mutual fund schemes. After the 2018 credit crisis, SEBI laid down the provision for creating segregated portfolios for protecting the interests of the unithold\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 79)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_175_175",
    "question": "Explain Secondary market activities These provisions pertain to the s as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 80).",
    "answer": "### Secondary market activities These provisions pertain to the s\n\n80 mutual funds, to the role of mutual funds in corporate governance. 7. Secondary market activities These provisions pertain to the secondary market activities by the mutual funds in all the markets—equity, debt, government securities, and derivatives. 8. Net Asset Value (NAV) NAV disclosures, rounding-off of NAV, cut-off time for various commercial transactions, time stamping and uniformity in calculation of sale and purchase price are the areas covered through regulatory provisions under this head. 9. Valuation Valuation of various securities in which the mutual fund scheme has invested. 10. Loads, fees and expenses Regulatory provisions impose limits to various loads, fees, and expenses. These provisions also cover disclosure of commission payable to distributors. 11. Dividend distribution procedure The procedure for distribution of dividend, the norms defining the calculation of distributable surplus, out of which the dividend can be paid out have been laid out in regulations, gui\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 80)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_176_176",
    "question": "Explain CHAPTER 5 as covered in 12 NISM-Series-VIII Equity Derivatives Certification Examination (Page 89).",
    "answer": "### CHAPTER 5\n\n88 CHAPTER 5: STRATEGIES USING EQUITY FUTURES AND EQUITY OPTIONS In the earlier chapters we have studied the features, contract specifications and payoff profiles of long and short positions in futures and options. Having understood the risk/ return profiles of both futures and options, now we turn to the application of these instruments for hedging, trading and arbitrage. First, we will understand how futures contracts can be used for hedging, trading and arbitrage. Next, we will examine different trading strategies using options. We will also understand arbitrage using options based on the principle of put-call parity. Lastly, we will consider the process of delta-hedging an options portfolio. 5.1 Futures contracts for hedging, speculation and arbitrage Derivative instruments such as futures and options were primarily created for managing risk. In Unit 3 we saw how stock and index futures contracts can be used for mitigating the risk of a single stock or a portfolio of stocks. We saw\n\n*Source: 12 NISM-Series-VIII Equity Derivatives Certification Examination.pdf (Page 89)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_177_177",
    "question": "Explain Corporate Debt Market Development Fund as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 81).",
    "answer": "### Corporate Debt Market Development Fund\n\n81 16A. Corporate Debt Market Development Fund (CDMDF) SEBI regulations for Corporate Debt Market Development Fund cover: registration and disclosure requirements, investment restrictions (corporate bonds, debentures), risk management and prudential norms, valuation and accounting standards, reporting and compliance obligations, investor eligibility and protection, and fund management and governance norms. Ensures transparency, investor protection, and market development. 16B. Execution Only Platforms (EOP) These regulations cover applicability and scope of EOPs, categories, eligibility criteria, on-boarding and integration, rights and obligations of EOPs, transaction and on-boarding fees, operational risk management, grievance redressal, handling of conflict of interest, technology related requirements, and disclosures, among others. 17. Miscellaneous All the matters not covered in the above 16 categories would get covered under miscellaneous Advertisements, valuation of securities, c\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 81)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_178_178",
    "question": "Explain Investment restrictions for mutual fund schemes Mutual fund i as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 82).",
    "answer": "### Investment restrictions for mutual fund schemes Mutual fund i\n\n82 4.2.3 Investment restrictions for mutual fund schemes Mutual fund is a managed investment vehicle. It is a pass-through vehicle—in that the risks and the returns are passed on to the unitholders. The investors have no control, over the investment management of the mutual fund. It is in this context that SEBI has laid down regulations pertaining to investment universe, restrictions and portfolio diversification for investment by mutual fund schemes. Such regulations intend to control the risks taken by the mutual fund managers. Regulation 39 of the SEBI MF Regulations, describes that subject to the investment objective of the relevant mutual fund scheme and provisions of these regulations, the asset management company shall invest funds of a mutual fund scheme only in the following: (a)securities; (b)money market instruments; (c)privately placed debentures; (d)securitised debt instruments, which are either asset backed or mortgage backed securities; (e)gold or gold-related instrument\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 82)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_179_179",
    "question": "Explain SEBI from time to time as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 83).",
    "answer": "### SEBI from time to time\n\n83 instruments as may be specified by SEBI from time to time. iv. A gold exchange traded fund scheme and silver exchange traded fund scheme shall be subject to the following investment restrictions: (a) the funds of any such scheme shall be invested only in gold or gold related instruments or silver or silver related instruments, as the case may be, in accordance with its invest-ment objective, except to the extent necessary to meet the liquidity requirements for honouring redemptions requests, as disclosed in the offer document; and (b) pending deployment of funds in accordance with clause (a), the mutual fund may invest such funds in short-term deposits of scheduled commercial banks. v. The funds of mutual fund scheme shall not in any manner be used in carry forward transactions except in the manner specified by SEBI. vi. The mutual fund may enter into derivatives transactions on a recognized stock exchange, subject to the framework specified by SEBI from time to time. vii. Any short\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 83)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_180_180",
    "question": "Explain Provided further that a mutual fund may enter into derivative as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 84).",
    "answer": "### Provided further that a mutual fund may enter into derivative\n\n84 Provided further that a mutual fund may enter into derivatives transactions in a recognized stock exchange, subject to the framework specified by the Board. Provided further that sale of government security already contracted for purchase shall be permitted in accordance with the guidelines issued by the Reserve Bank of India in this regard. x. Every mutual fund shall get the securities purchased or transferred in the name of the mutual fund on account of the concerned scheme except in respect of such securities as may be specified by SEBI from time to time. xi. Pending deployment of funds of a scheme in terms of investment objectives of the scheme, a mutual fund may invest them in short term deposits of schedule commercial banks, subject to such Guidelines as may be specified by the Board. xii. Investment by mutual fund schemes shall be subject to such prudential limits as prescribed by SEBI from time to time. Restrictions on SIF Investments As per regulation 51 of the SEBI MF Regu\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 84)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_181_181",
    "question": "Explain No advertisement shall directly or indirectly discredit other as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 85).",
    "answer": "### No advertisement shall directly or indirectly discredit other\n\n85 viii. No advertisement shall directly or indirectly discredit other advertisements or make unfair comparisons. ix. Advertisements shall be accompanied by a standard warning in legible fonts which states ‘Mutual Fund investments are subject to market risks, read all scheme related documents carefully.’ No addition or deletion of words shall be made to the standard warning. x. Advertisements in vernacular language(s) shall contain the standard warning as specified in previous clause in the vernacular language. xi. In audio-visual media-based advertisements, the standard warning in visual and accompanying voice-over reiteration shall be audible in a clear and understandable manner. For example, in standard warning, both the visual and the voice-over reiteration containing 14 words running for at least 5 seconds may be considered as clear and understandable. In addition to the provisions of the fifth Schedule, mutual funds shall comply with the following:30  While advertising pay out o\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 85)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_182_182",
    "question": "Explain Performance of other schemes managed by the fund manager, alo as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 87).",
    "answer": "### Performance of other schemes managed by the fund manager, alo\n\n87  Performance of other schemes managed by the fund manager, along with their respective scheme’s benchmark, shall be provided in terms of CAGR for a period of 1 year, 3 years and 5 years.  In case the number of schemes managed by a fund manager is more than six, then the AMC may disclose the total number of schemes managed by that fund manager along with the performance data of top 3 and bottom 3 schemes (in addition to the performance data of the scheme for which the advertisement is being made) managed by that fund manager in all performance-related advertisements. However, in such cases, AMCs shall ensure that a true and fair view of the performance of the fund manager is communicated by providing additional disclosures if required.  If a mutual fund scheme has not been managed by the same fund manager for the full period of information being published in the advertisement, the same should be disclosed in a footnote.  Further, for the advertisement published in internet-enable\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 87)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_183_183",
    "question": "Explain However, in order to facilitate the establishment and initial as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 88).",
    "answer": "### However, in order to facilitate the establishment and initial\n\n88 its regular mutual fund. However, in order to facilitate the establishment and initial recognition of the SIF’s brand, the AMC may use the sponsor’s or mutual fund’s brand name in the offer documents, advertisements and promotional materials of the SIF for a period of five years from the date of SEBI’s approval for the launch of the SIF. Further, when referring to the sponsor’s or mutual fund’s brand name for SIF, the AMC is recommended to use phrases such as “brought to you by,” “offered by,” or similar terms. The font size of the sponsor’s or Mutual Fund’s brand name in all offer documents, marketing, and promotional materials must be equal to or smaller than the font size of the SIF’s brand name. The AMC must adhere to the advertisement guidelines applicable to Mutual Fund schemes for all investment strategies offered under the SIF. The AMC shall also be required to maintain a separate website or a dedicated web page exclusively for the SIF, ensuring clear differentiation between\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 88)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_184_184",
    "question": "Explain Right to beneficial ownership Unit-holders have a proportiona as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 89).",
    "answer": "### Right to beneficial ownership Unit-holders have a proportiona\n\n89 Right to beneficial ownership Unit-holders have a proportionate right to the beneficial ownership of the assets of the scheme. The investor can ask for a Unit Certificate for his/her Unit-holding. Investors also have the option to receive an allotment of mutual fund units of open ended and closed end schemes in their demat account. The mutual fund/AMC is bound to co-ordinate with the RTA and Depository to facilitate this.32 Units of all mutual fund schemes held in the dematerialised form are freely transferable.33 Further, the asset management company shall allow transfer of mutual fund units in the manner specified by SEBI from time to time. Right to change the distributor Investors can choose to change their distributor or opt for direct investing. This needs to be done through a written request by the investor. In such cases, AMCs will need to comply, without insisting on any kind of ‘No Objection Certificate’ from the existing distributor. Right to Inspect documents Unit-holders\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 89)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_185_185",
    "question": "Explain Pending investor complaints can be a ground for SEBI to refus as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 90).",
    "answer": "### Pending investor complaints can be a ground for SEBI to refus\n\n90 disposal. Pending investor complaints can be a ground for SEBI to refuse permission to the AMC to launch new schemes. Rights of investors in the context of change in Fundamental Attributes If there is a change in the fundamental attributes of a mutual fund scheme, then the unitholders are provided the option to exit at the prevailing NAV without any exit load. This exit window has to be open for at least 30 days. The asset management company shall ensure that no change in the fundamental attributes of any scheme, fees and expenses payable or any other change that would modify the scheme and affect the interest of unit holders, shall be carried out unless: a. written communication (including digital modes such as email/SMS etc.) about the proposed change is sent to each unit holder; b. details, as specified by the Board, are appropriately displayed on the website of asset management company; and c. unit holders are given an option to exit at the prevailing Net Asset Value without any\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 90)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_186_186",
    "question": "Explain Regulators of Financial Markets Regulation of the financial m as covered in NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026 (Page 90).",
    "answer": "### Regulators of Financial Markets Regulation of the financial m\n\n90 5.3 Regulators of Financial Markets Regulation of the financial markets is motivated by the need to safeguard the interests of investors. What is paramount is to ensure that investors make informed decisions about their financial transactions on the basis of a fair understanding of various markets which enable such financial transactions. The Reserve Bank of India (RBI) regulates commercial banks, the Securities and Exchange Board of India (SEBI) regulates securities markets and commodity, the Insurance Regulatory and Development Authority of India (IRDAI) regulates insurance companies, the Pension Fund Regulatory and Development Authority (PFRDA) regulates the pension sector. The Central Government exercises a certain level of oversight on these and other regulatory institutions. FSDC, Financial Stability and Development Council, is a government-established body that monitors and addresses financial stability, financial sector development, and financial inclusion 5.3.1 Ministry of \n\n*Source: NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026.pdf (Page 90)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_187_187",
    "question": "Explain AMC is expected to make a continuous effort to remind the inv as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 91).",
    "answer": "### AMC is expected to make a continuous effort to remind the inv\n\n91 AMC is expected to make a continuous effort to remind the investors through letters to claim their dues. The Annual Report has to mention the unclaimed amount and the number of such investors for each scheme. Recovery of unclaimed amounts by the investors is as follows:  If the investor claims the money within 3 years, then payment is based on prevailing NAV i.e., after adding the income earned on the unclaimed money.  If the investor claims the money after 3 years, then payment is based on the NAV at the end of 3 years. Investors also have rights to various services such as receiving account statements, statements of portfolios, half-yearly disclosures etc. To enhance transparency, SEBI has mandated mutual funds to disclose details of debt and money market securities transacted in their schemes portfolio, including inter-scheme transfers, on a daily basis with a time lag of 15 days in a prescribed format.36 Proceeds of Illiquid Securities It is possible that security was treated \n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 91)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_188_188",
    "question": "Explain SEBI Complaint Redress System SEBI Complaint Redress System as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 92).",
    "answer": "### SEBI Complaint Redress System SEBI Complaint Redress System\n\n92 company shall redress investor grievances promptly but not later than twenty-one calendar days from the date of receipt of the grievance and in such manner as may be specified by the Board. SEBI Complaint Redress System SEBI Complaint Redress System (SCORES) is a web-based centralized grievance redress system of SEBI. SCORES enables investors to lodge, follow up on their complaints and track the status of redressal of such complaints online on the website (http://scores.sebi.gov.in). This system enables the market intermediaries and listed companies to receive complaints from investors, redress such complaints and report redressal. All the activities starting from a lodging of a complaint till its closure by SEBI is online and works in an automated environment. An investor, who is not familiar with SCORES or does not have access to SCORES, can lodge complaints in physical form at any of the offices of SEBI. Such complaints are scanned and then uploaded in SCORES for processing.38 En\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 92)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_189_189",
    "question": "Explain Contain 4 as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 93).",
    "answer": "### Contain 4\n\n93 3. Contain 4. Recover 5. Evolve 4.5 AMFI Code of Conduct for Intermediaries 4.5.1 AMFI Code of Ethics (ACE) One of the objectives of the Association of Mutual Funds in India (AMFI) is to promote the investors’ interest by defining and maintaining high ethical and professional standards in the mutual fund industry. The AMFI Code of Ethics (ACE) sets out the standards of good practices to be followed by the Asset Management Companies in their operations and in their dealings with investors, intermediaries and the public. SEBI (Mutual Funds) Regulation, 2026 requires all Asset Management Companies and Trustees to abide by the Code of Conduct as specified in the Fourth Schedule to the Regulation. Appendix 1 has the details. The AMFI Code has been drawn up to supplement that schedule, to encourage standards higher than those prescribed by the Regulations for the benefit of investors in the mutual fund industry. Appendix 2 has the details. While the SEBI Code of Conduct lays down broad pr\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 93)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_190_190",
    "question": "Explain Chapter 4-Sample Questions 1 as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 94).",
    "answer": "### Chapter 4-Sample Questions 1\n\n94 Chapter 4-Sample Questions 1. Which of the following regulates mutual funds in India? a. Securities and Exchange Board of India b. Association of Mutual Funds in India c. Asset Management Companies d. Board of Trustees of mutual funds 2. Mutual funds can buy and sell securities only on delivery basis. State whether this statement is True or False. a. True b. False 3. Which of the following statements is ‘True’ with respect to celebrity endorsement for mutual funds? a. SEBI has permitted celebrity endorsement at the industry level for the purpose of increasing the awareness of mutual funds b. SEBI has permitted celebrity endorsements for the promotion of individual mutual fund schemes c. Celebrities can endorse only NFOs d. Celebrities can endorse only ongoing mutual fund schemes 4. Investors have the right to specify up to ___nominees for their mutual fund investment folios. a. Zero b. One c. Two d. Ten\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 94)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_191_191",
    "question": "Explain CHAPTER 5 as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 95).",
    "answer": "### CHAPTER 5\n\n95 CHAPTER 5: SCHEME RELATED INFORMATION 5.1 Mandatory Documents “Mutual fund investments are subject to market risk. Please read all scheme related documents before investing.” These lines are mentioned in all mutual fund related communications. So, what are the scheme related documents? The legal documents that provide the information that the investor requires are available called in the scheme related documents - Scheme Information Document (SID), Statement of Additional Information (SAI) and the Key Information Memorandum (KIM). Scheme related documents can be used for making an informed investment decision. The suitability of a mutual fund scheme to an investor depends upon the features of the scheme and matching it to the needs of the investor from the investment. Investors need to note that their investments are governed by the principle of caveat emptor i.e., let the buyer beware. An investor is presumed to have read and understood the scheme related documents before investing\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 95)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_192_192",
    "question": "Explain Since investors are not sophisticated experts of finance or l as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 96).",
    "answer": "### Since investors are not sophisticated experts of finance or l\n\n96 permitted to add any other disclosure, which it feels, is ‘material’ for the investor. Since investors are not sophisticated experts of finance or law, the documents are prepared in simple language, and in a clear, concise and easy to understand style. While SEBI does not approve or disapprove the Scheme Related Documents, it gives its observations. The mutual fund needs to incorporate these observations in these documents. Thus, the Documents in the market are “vetted” by SEBI, and not approved by SEBI. Draft SID and SAI are public documents, available for viewing on SEBI’s website (https://www.sebi.gov.in/filings/mutual-funds.html). The final documents (after incorporating SEBI’s observations) have to be hosted on AMFI’s website (www.amfiindia.com) as prescribed by SEBI. Every mutual fund, on its website, provides for download of these documents for all its current schemes. Objective of the scheme related documents SID and SAI together are the primary source of information for any\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 96)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_193_193",
    "question": "Explain SID, name of the mutual fund, and name and contact informatio as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 97).",
    "answer": "### SID, name of the mutual fund, and name and contact informatio\n\n97 dates (opening, closing, re-opening), date of SID, name of the mutual fund, and name and contact information of the AMC and trustee company. The cover page has the following standard clauses, which every investor ought to note “The particulars of the Scheme have been prepared in accordance with the Securities and Exchange Board of India (Mutual Funds) Regulations 2026, as amended till date, and filed with SEBI, along with a Due Diligence Certificate from the AMC. The units being offered for public subscription have not been approved or recommended by SEBI nor has SEBI certified the accuracy or adequacy of the Scheme Information Document”. The Scheme Information Document is structured in the following manner:  Table of Contents  Highlights  Introduction  Risk Factors  Standard  Scheme-specific  Provisions regarding the minimum number of investors in the scheme  Any other special considerations  Definitions  Due Diligence Certificate (issued by the AMC)  Information about t\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 97)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_194_194",
    "question": "Explain Highlights as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 99).",
    "answer": "### Highlights\n\n99 objective is also available in the segment on Highlights/Summary of the Scheme at the beginning of the Scheme Information Document. (d) The segment on ‘Information about the Scheme’ of the SID describes the Asset Allocation of the scheme, which is the proportion of the net assets of the scheme that will be invested in different asset classes such as equity, debt and others. Apart from the asset allocation, the level of risk in each of these asset classes is provided to help investors assess the level of risk in the scheme as also to understand the nature of returns of the scheme. (e) The scheme information document also describes the types of instruments that the scheme is likely to invest in. SID also gives details of the regulatory restrictions on the investments that the scheme will make. (f) The Investment Strategy that will be followed by the scheme is covered under SID. This section informs investors about the philosophy adopted to identify securities to be included in the por\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 99)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_195_195",
    "question": "Explain Permanent Account Number as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 100).",
    "answer": "### Permanent Account Number\n\n100 form, points at which the application can be submitted, the modes of payments for purchases made and the details to be provided for each option available for payments and restricted modes such as third party payments along with exceptions, the mandatory information to be provided such as Permanent Account Number (PAN), bank account details and compliance with Know Your Customer (KYC) norms and exceptions to the rules (if any), the cut-off time for submission of applications, facilities and modes available for transacting in the units, regulations specific for any special category of investors such as minors, NRI and PIO investors, the facilities available to investors such as holding investments in demat form, and any other information that a prospective investor may require. Transactions: purchase and repurchase prices The information available in the SID for NFOs and Ongoing Offer covers information on the price at which investors can purchase and redeem units. This price will de\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 100)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_196_196",
    "question": "Explain Banker to the Government as covered in NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026 (Page 92).",
    "answer": "### Banker to the Government\n\n92  Banker to the Government: performs merchant banking function for the central and the state governments; also acts as their banker.  Banker to banks: maintains banking accounts of all scheduled banks. 5.3.5 Securities and Exchange Board of India (SEBI) The Securities and Exchange Board of India (SEBI), a statutory body appointed by an Act of Parliament (SEBI Act, 1992), is the primary regulator of securities markets in India. The Preamble of the Securities and Exchange Board of India describes the basic functions of the Securities and Exchange Board of India as \"...to protect the interests of investors in securities and to promote the development of, and to regulate the securities market and for matters connected therewith or incidental thereto\". Some of the Functions of SEBI:  Regulating the business in stock exchanges and other securities markets.  Register and regulate the working of intermediaries associated with the securities market such as stock brokers, authorised person\n\n*Source: NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026.pdf (Page 92)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_197_197",
    "question": "Explain Supervises the functioning of the Tariff Advisory Committee t as covered in NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026 (Page 93).",
    "answer": "### Supervises the functioning of the Tariff Advisory Committee t\n\n93  Supervises the functioning of the Tariff Advisory Committee that determines the rates for general insurance products. It also lays down the modalities for investment of funds by insurance companies. 5.3.7 Pension Fund Regulatory and Development Authority (PFRDA) The PFRDA is the authority entrusted to act as a regulator of the pension sector in India under the PFRDA Act, 2013. PFRDA regulates the National Pension System (NPS) and any other pension scheme specified under its ambit. It is responsible for registering the various constituents such as the fund managers, custodians, central record keeping agency and trustee banks and to define the parameters of their roles and responsibilities. The Act and its provisions apply to the National Pension System (NPS) and other pension schemes not regulated by any other enactment. The NPS will be based on defined contributions. It will also offer a menu of investment choices and Fund Managers. The functions and responsibilities of the PFRDA \n\n*Source: NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026.pdf (Page 93)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_198_198",
    "question": "Explain RBI has directed CICs to furnish Free Full Credit Report as covered in NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026 (Page 97).",
    "answer": "### RBI has directed CICs to furnish Free Full Credit Report\n\n97 from CICs. RBI has directed CICs to furnish Free Full Credit Report (FFCR) which includes credit score to individual borrowers once in a calendar year. Account Aggregators (AA) Account aggregators are financial entities that are licensed by the Reserve Bank of India whose main role is to bring together different parts of customer information and share it in a consolidated manner with third parties. This is done only with the express consent of the customer whose data is being shared. It is meant to ensure that there is proper data available so digital lending becomes easier and more people are brought into the formal credit system. The customer has the right to revoke their consent at any point of time. Also, this can lead to less paperwork in the entire lending process making the experience easier and quicker. 5.4.2 Securities Market under SEBI Definition of securities The term “securities” has been defined in Section 2 (h) of the Securities Contracts (Regulation) Act 1956. The Act\n\n*Source: NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026.pdf (Page 97)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_199_199",
    "question": "Explain Let us assume the Net Asset Value as covered in NISM Series-X-B_Investment Adviser Level 2 (Page 110).",
    "answer": "### Let us assume the Net Asset Value\n\n109 Let us assume the Net Asset Value (NAV) of the scheme is Rs 10. The withdrawal of Rs 5,000 from this scheme will mean that 500 units are being sold (i.e. Rs. 5000/NAV of the scheme, which is Rs. 10). The remaining units in his mutual fund scheme post this withdrawal, will be 7,500 units (i.e. 8,000-500). During the start of the next month if the NAV of the scheme increases to Rs 20, then the withdrawal of Rs 5,000 would mean selling of 250 units (i.e. Rs 5,000/NAV of the scheme, which is Rs 20). The mutual fund would be left with 7,250 units post this withdrawal (i.e.7,500-250). So, with each withdrawal, the mutual fund will see a decline in its units. At higher NAVs, one may redeem fewer units to fulfill the cash requirements. Conversely, as the NAV falls, it would have the opposite effect, requiring the redemption of more units. An essential aspect of benefiting from this plan and making the most of it is by planning the SWP, keeping in mind the needs and the end goal of the clie\n\n*Source: NISM Series-X-B_Investment Adviser Level 2.pdf (Page 110)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_200_200",
    "question": "Explain The segment on Highlights as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 101).",
    "answer": "### The segment on Highlights\n\n101 The segment on Highlights/Summary of the scheme available at the beginning of the SID provides a summary of the Liquidity in the investment in the scheme. SID provides also details of the price for redemption, the cut-off time for submitting the requests and how the request can be made and the modes by which the payments will be made for different categories of investors. Fees, expenses, transaction charges SID details the different categories of expenses, fees and loads that affect the returns to the investors in the scheme. The fees are charged to the scheme and the NAV reflects the adjustment. The loads are paid by each investor out of their investment value at the time of exit. The examples provided in this section make it easier for the investor to understand the impact. Information on the transaction charges39 that the investor directly pays is mentioned in the segment on Highlights/Summary of the scheme available at the beginning of the SID. Special products and facilities S\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 101)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_201_201",
    "question": "Explain Statement of Additional Information Statement of Additional I as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 102).",
    "answer": "### Statement of Additional Information Statement of Additional I\n\n102 5.1.2 Statement of Additional Information Statement of Additional Information (SAI), has statutory information about the mutual fund or AMC, that is offering the scheme. Therefore, a single SAI is relevant for all the schemes offered by a mutual fund. Content of Statement of Additional Information Every mutual fund, on its website, provides for download of its SAI. However, investors have a right to ask for a printed copy of the SAI. Through the AMFI website (www.amfiindia.com), investors can access the SAI of all the mutual funds. Box 5.1 Fundamental Attributes Within the SID, there is an important section on fundamental attributes of a scheme with following parameters: (i) Type of a scheme  Open ended/Close ended/Interval scheme  Sectoral Fund/Equity Fund/Balance Fund/Income Fund/Index Fund/Any other type of Fund (ii) Investment Objective  Main Objective - Growth/Income/Both.  The tentative portfolio break-up of Equity, Debt, Money Market Instruments, other permitted securiti\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 102)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_202_202",
    "question": "Explain Refer to SAI from the website of any mutual fund and go throu as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 103).",
    "answer": "### Refer to SAI from the website of any mutual fund and go throu\n\n103 Refer to SAI from the website of any mutual fund and go through the sections discussed below for a better understanding of how these documents can be used to understand the features of a mutual fund scheme. Content of SAI Description of Content Constituents of the mutual fund SAI gives complete details of the constituents of the mutual fund-- Sponsors, AMC and Trustee Company, of service providers {Custodian, Registrar & Transfer Agent, Statutory Auditor, Fund Accountant (if outsourced) and Collecting Bankers}. This includes their experience, condensed financial information (for schemes launched in last 3 financial years), key personnel, rights and obligations and other information the investor may require to evaluate the investment. How to Apply SAI provides guidance on how to apply. Rights of Unit-holders SAI details the rights to beneficial ownership of the assets of the scheme, timelines for servicing investor applications and acknowledgements, right to receive information and \n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 103)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_203_203",
    "question": "Explain Head Office of the Mutual Fund is situated as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 105).",
    "answer": "### Head Office of the Mutual Fund is situated\n\n105 having nationwide circulation as well as in a newspaper published in the language of region where the Head Office of the Mutual Fund is situated. b. In case of other changes: i. The AMC shall be required to issue an addendum and display the same on its website immediately. ii. The addendum shall be circulated to all the distributors/brokers/Investor Service Centre (ISC) so that the same can be attached to all KIM and SID already in stock till it is updated. iii. Latest applicable addendum shall be a part of KIM and SID. (e.g., in case of changes in load structure the addendum carrying the latest applicable load structure shall be attached to all KIM and SID already in stock till it is updated). iv. Further, the account statements shall continue to include applicable load structure. Updation of SAI  Regular update has to be done by the end of 3 months of every financial year. Material changes have to be updated on an ongoing basis and uploaded on the websites of the mutual fund and\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 105)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_204_204",
    "question": "Explain Disclosure of Daily NAV Each scheme as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 106).",
    "answer": "### Disclosure of Daily NAV Each scheme\n\n106 Disclosure of Daily NAV Each scheme’s NAV is required to be disclosed at the end of each business day. The same is published on the website of the AMC. The Mutual Fund declares the Net Asset Value of the scheme on every business day on AMFI’s website https://www.amfiindia.com/net-asset- value (as per the time limit for uploading NAV defined in the applicable guidelines) and also on their website. In case of open-ended schemes, the NAV is calculated for all business days and released to the Press. In Liquid and Overnight Funds, NAVs are declared on Sundays / holidays as well, which reflects the accrual for that day. In case of closed-ended schemes, the NAV is calculated at least once a week. SEBI has revised the time limit for the disclosure of NAV of Mutual Fund Schemes investing overseas.40 With the availability of historical NAV, an investor should also be able to calculate how a scheme has performed over whatever period one wants to check for. Disclosure of Total Expense Ratio O\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 106)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_205_205",
    "question": "Explain Table 5 as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 107).",
    "answer": "### Table 5\n\n107 Table 5.1 Total Expense Ratio (TER) for Mutual Fund Scheme Any change in the BER in comparison to previous base BER charged to any scheme/plan shall be communicated to investors of the scheme/plan through notice via email or SMS at least three working days prior to effecting such change. (For example, if changed BER is to be effective from January 8, 2026, then notice shall be given latest by January 2, 2026, considering at least three working days prior to effective date). Further, the notice of change in BER shall be updated in the aforesaid section of website at least three working days prior to effecting such change. Scheme-wise dashboard on mutual fund website Each AMC is also required to publish a scheme performance dashboard on the website, and update it on a regular basis. The dashboard highlights how various schemes of the mutual fund have performed over various holding periods. The scheme performance data is also available on the AMFI website.41 41https://www.amfiindia.co\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 107)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_206_206",
    "question": "Explain Most AMCs allow this dashboard to be downloaded in a tabular as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 108).",
    "answer": "### Most AMCs allow this dashboard to be downloaded in a tabular\n\n108 Most AMCs allow this dashboard to be downloaded in a tabular form. This contains the following information about the schemes of the mutual fund: • Scheme name • Scheme classification and category: For example, Equity multi-cap scheme; or Solution- oriented scheme–retirement fund • Type of scheme: Open-ended or close-ended • The investment objective of the scheme • Name of the fund manager • Benchmark index (including additional benchmark, if any) • Exit load42 and lock-in period (if any) • Plans and options: For example, direct and regular plans; Income Distribution cum capital withdrawal and growth options, etc. • Minimum investment amount • Month-end AUM • TER • Scheme inception date • Month-end portfolio • Scheme performance Such a dashboard allows an investor to make an easy comparison of schemes across the mutual fund. Risk-o-meter To enable investors to make an informed decision regarding their investments, a pictorial representation of the risk to the principal invested in a\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 108)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_207_207",
    "question": "Explain The above risk-o-meter indicates that investors should unders as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 109).",
    "answer": "### The above risk-o-meter indicates that investors should unders\n\n109 The above risk-o-meter indicates that investors should understand that their principal will be at moderate risk. There is also a written statement of the risk to the principal below the ‘Risk- o-meter’. Risk-o-meter shall have the following six levels of risk for mutual fund schemes with the given color scheme  Low risk – Irish Green [#08A04B]  Low to Moderate risk – Chartreuse [#7FFF00]  Moderate risk – Neon Yellow [#FFFF33]  Moderately High risk – Caramel [#C68E17  High risk – Dark Orange [#FF8C00]  Very High risk – Red [#F70D1A] The mutual fund has to calculate the risk value of each scheme based on the parameters that have been provided. Every scheme needs to check the parameters and then determine its risk for the investor. This has to be depicted on the risk-o-meter. If there is any change in the risk level then this has to be conveyed through a Notice cum addendum and email or SMS to the unitholders. The risk-o-meter has to be evaluated on a monthly basis. The format f\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 109)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_208_208",
    "question": "Explain Annualized volatility Risk value on risk as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 110).",
    "answer": "### Annualized volatility Risk value on risk\n\n110 table43: Annualized volatility Risk value on risk <10% 3 (Moderate) 10-15% 4 (Moderately High) 15-20% 5 (High) >20% 6 (Very High) While the risk-o-meter is an attempt to simplifying the presentation of levels of risk, it may be referred as the first step in the analysis of scheme categories, however, it should not be the only factor for taking an investment decision. The same may apply to the discussion on risk profiles of various schemes that preceded the discussion on risk-o-meter. Each category would have some risks that are common to the category, and various schemes may take different risks, even within the same category. An investor would be advised to do careful research oneself. In case one is unable to do so, one must consider taking help of a mutual fund distributor or a registered investment adviser.44 Risk-Band - SIFs While the Risk-o-meter is mandatory in case of the mutual funds schemes, the SIFs are riskier than all the other mutual fund schemes. In such a case, and \n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 110)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_209_209",
    "question": "Explain Private placement Securities are issued to a select set of in as covered in NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026 (Page 107).",
    "answer": "### Private placement Securities are issued to a select set of in\n\n107 b. Private placement Securities are issued to a select set of investors who can bid and purchase the securities on offer. This is primarily a wholesale issue of securities to institutional investors by an unlisted company. c. Preferential issue Preferential issue means an issue of specified securities by a listed issuer to any select person or group of persons on a private placement basis in accordance with SEBI Regulations and does not include an offer of specified securities made through employee stock option scheme, employee stock purchase scheme or an issue of sweat equity shares or depository receipts issued in a country outside India or foreign securities. d. Qualified Institutions Placement Qualified institutions placement means issue of eligible securities by a listed issuer to qualified institutional buyers on a private placement basis and includes an offer for sale of specified securities by the promoters and/or promoter group on a private placement basis. Qualified insti\n\n*Source: NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026.pdf (Page 107)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_210_210",
    "question": "Explain As supply decrease, the price may once again increase as covered in NISM-Series-XV-Research Analyst Workbook - September 2026 (Page 103).",
    "answer": "### As supply decrease, the price may once again increase\n\n103 may find it uneconomical to run the operation and may abandon the capacity. As supply decrease, the price may once again increase. Inventory cycle: Inventory cycles are short term cycles that occur within a commodity cycle. These occur on account of inventory adjustments by producers and customers. Customers who may have huge inventory may temporarily reduce procurement. This would result in high inventory pile up at the suppliers’ end resulting in fall in prices. Similarly, during a downturn, cautious customers may significantly reduce their procurement. However, if demand for their products improves marginally, they may not have adequate inventory and will have to go for immediate procurement. This can result in prices increasing. In April 2020, huge inventory of crude oil in Oklahoma resulted in the price of crude oil futures crashing and trading at around USD 20 per barrel. The futures price temporarily went negative. However, as the inventory situation improved, the prices imp\n\n*Source: NISM-Series-XV-Research Analyst Workbook - September 2026.pdf (Page 103)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_211_211",
    "question": "Explain Disclosure pertaining to change in control of the AMC While s as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 112).",
    "answer": "### Disclosure pertaining to change in control of the AMC While s\n\n112 prominently on their website Disclosure pertaining to change in control of the AMC While seeking the approval of SEBI for change in the control of the AMC, the mutual fund handing over the control to another person, should file the draft letter / email to be sent to the unitholders along with draft advertisement to be published in the newspaper.46 5.2 Non-Mandatory Disclosures Fund Factsheet One of the most popular documents from the mutual fund is the monthly Fund Factsheet. Investors, fund distributors, fund rating agencies, research analysts, media and others access information about the various schemes of the mutual fund and extensively use this document. While it is not a regulatory requirement to publish the monthly fact sheet, it is a market practice followed by all the fund houses, on a voluntary basis. Publishing it monthly is part of AMFI best practices guideline. Since fund factsheet is a marketing and information document, various SEBI regulations pertaining to informat\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 112)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_212_212",
    "question": "Explain Chapter 5 as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 113).",
    "answer": "### Chapter 5\n\n113 Chapter 5: Sample Questions 1. “Please read the scheme related documents carefully” – which documents does this line refer to? a. Scheme Information Document and audited balance sheet of the Asset Management Company b. Trust deed and Key Information Memorandum c. Statement of Additional Information and fund fact sheet d. Scheme Information Document and Statement of Additional Information 2. Which of the following statements is ‘TRUE’ with respect to the Scheme Information Document (SID) and Statement of Additional Information (SAI)? a. These two documents are prepared in the format prescribed by Association of Mutual Funds in India as part of AMFI’s Code of Conduct b. These two documents are prepared in the format prescribed by Association of Mutual Funds in India as part of AMFI’s Best Practices Circular c. These two documents are prepared in the format prescribed by Securities and Exchange Board of India d. Each Asset Management Company is free to prepare these documents in the f\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 113)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_213_213",
    "question": "Explain CHAPTER 6 as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 114).",
    "answer": "### CHAPTER 6\n\n114 CHAPTER 6: FUND DISTRIBUTION AND CHANNEL MANAGEMENT PRACTICES 6.1 The role and importance of mutual fund distributors An investor needs to invest the money in a portfolio of various investment options to achieve financial goals. This process of building a portfolio could be achieved with the help of the selection of a basket of mutual fund schemes. However, one may still need help in constructing a portfolio with the help of an expert. This expert could be a mutual fund distributor. In Chart 6.1, two professionals have been shown between the investor and her investment portfolio, viz., a mutual fund distributor, and a fund manager. This fund manager could be a mutual fund manager managing a mutual fund portfolio in line with the scheme’s investment objectives, as discussed earlier. The fund manager analyses various inputs and data points including the company specific or industry specific information, and economy wide factors. The analysis may include liquidity aspects in the marke\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 114)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_214_214",
    "question": "Explain Some new players have entered the fray of late as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 117).",
    "answer": "### Some new players have entered the fray of late\n\n117 or regional distributors in the mutual fund industry. Some new players have entered the fray of late. These are the e-commerce platforms and few other online distributors that also distribute mutual fund schemes. These players operate through the internet without having a physical office for the clients to visit. SEBI has provided the guidelines for Execution Only Platforms (EOP), relevant for digital / online platforms. 6.3 Modes of distribution Traditionally, not just mutual funds, but all financial products were distributed through the use of application forms printed on paper. This process involved carrying physical forms to the client’s place and then depositing those forms at the respective official points of acceptance (OPOAs). With the advent of the internet and mobile phones, the distribution channel shifted to digital mode. Of late, the balance is shifting towards digital transactions, though the physical paper-based transactions continues. Many distributors and their inv\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 117)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_215_215",
    "question": "Explain BSE STAR Mutual Funds Platform as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 118).",
    "answer": "### BSE STAR Mutual Funds Platform\n\n118 BSE STAR Mutual Funds Platform. NMF II platform of NSE has two versions - one for trading members and one for distributors. All trading members of the stock exchange who have registered with AMFI as Mutual Fund Distributor and have signed up with the respective mutual fund can offer transactions through this facility to their investors. The units can also be transacted on these platforms through clearing members of the stock exchange. Depository participants can process redemption requests only. The list of eligible schemes for transaction on these platforms are notified by the respective mutual funds. These eligible schemes are not listed on the stock exchange. Similarly, distributors having valid AMFI registration can seek limited purpose membership of the Exchange to transact in Mutual Fund units only. The stock exchanges only offer a transaction platform, but they do not replace the RTAs. Since this is essentially an order routing system between the investors and the AMC, the e\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 118)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_216_216",
    "question": "Explain MF Utilities MF Utilities as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 119).",
    "answer": "### MF Utilities MF Utilities\n\n119 6.3.3 MF Utilities MF Utilities (MFU) is a transaction aggregating platform that connects investors, RTAs, distributors, banks, AMCs and others. MFU facilitates the distributors with online access to submit investor transactions. This platform provides them with a single point for time- stamping of transactions, document submission, paperless transaction facility, and login facility for their clients. Investors who register on the MFU are allotted a Common Account Number (CAN) under which all their mutual fund holdings are consolidated. Investors have to be KYC compliant to register for a CAN. If an investor is not already KYC compliant, then the MFU will facilitate KYC registration along with the allotment of ‘CAN’. The MFU offers a Common Transaction Form to transact in multiple schemes across participating mutual funds using a single form. The form can be submitted through a mutual fund distributor or to neutral Points of Service (PoS) and others irrespective of the RTA servicin\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 119)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_217_217",
    "question": "Explain Demat and Non-Demat holdings, in one dashboard as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 120).",
    "answer": "### Demat and Non-Demat holdings, in one dashboard\n\n120 both Demat and Non-Demat holdings, in one dashboard. • Service Requests: Allows, via the MFCentral portal, paperless updates for bank mandates, email/mobile numbers, KYC, and nominee details. • Financial Transactions: Perform transactions such as purchasing (lumpsum/SIP), redemption, and switching of mutual fund schemes. • Folio Management: Consolidate multiple folios, update details for minors turning adults, and update FATCA/CRS declarations. • Data Access: Generate Consolidated Account Statements (CAS) and view information on unclaimed dividends or bonuses. • Family Portfolio Tracking: Enables users to consolidate and track investments of family members under one profile. 6.3.4 Computer-based and Mobile-based Apps offered by distributors Apart from the above platforms and the websites of distributors, the transaction facilities are now available on mobile devices –smartphones, feature phones, and tablet computers. This makes it even more convenient than going to a website. These\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 120)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_218_218",
    "question": "Explain Pricing a Public Issue of Shares SEBI as covered in NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026 (Page 111).",
    "answer": "### Pricing a Public Issue of Shares SEBI\n\n111 6.1.6 Pricing a Public Issue of Shares SEBI’s Regulations allow an issuer to decide the price at which the shares will be allotted to investors in a public issue. This can either be fixed by the issuer in consultation with the managers of the issue or it can be determined by a process of bidding by investors. Based on the method used to determine the price, a public issue can be categorized as: a. Fixed Price Issue In a fixed price issue of shares to the public, the company in consultation with the lead manager (who is the merchant banker in-charge of the issue) would decide on the price at which the shares will be issued. The company justifies the price based on the expected performance of the company and the price of shares of comparable companies in the market. This information is made available to the investors when the issue is announced so that investors know the price at which the shares will be allotted to them at the time of making the application. b. Book Built Issue The \n\n*Source: NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026.pdf (Page 111)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_219_219",
    "question": "Explain Price No as covered in NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026 (Page 112).",
    "answer": "### Price No\n\n112 Price No. of Shares Total Demand Rs 144 1000 (A) 1000 Rs 140 1500 (B) 2500 (A+B) Rs 135 2500 (C ) 5000(A+B+C) Rs 130 1000 (D) 6000 (A+B+C+D) Rs 120 500 E 6500 (A+B+C+D+E) The offer of 5,000 shares is filled up at the cut-off price of Rs.135. All investors who bid at this price and higher are eligible for allotment in their respective categories. Book built issues may also have a clause which allows allotment to retail investors at a price that is at a discount to the cut off price which cannot however be at a price not lower than by more than ten percent of the price at which shares are allotted to the other category of investors. Reservations to different categories of investors such as Qualified Institutional Buyers, mutual funds etc. are required to be made during the course of the issue. The details may be referred to in SEBI (Issue of Capital and Disclosure Requirements) Regulations (SEBI (ICDR)). 6.1.7 Regulatory Norms for Public Issue of Shares Primary market offerings are s\n\n*Source: NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026.pdf (Page 112)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_220_220",
    "question": "Explain The company making a public issue of shares has to file with as covered in NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026 (Page 113).",
    "answer": "### The company making a public issue of shares has to file with\n\n113 investment or exit from the investment through the mechanism of listing. The company making a public issue of shares has to file with SEBI a document giving all information of the issuer and the proposed issue such as the operations and finances of the company, the current and future projects, the details of the promoters of the company, the proposed use of funds raised and details of the shares being issued such as the number of shares being raised and the price band. This document is called a prospectus. A draft prospectus in the specified format is first filed with SEBI for comments and approval. The modifications, if any, are incorporated before the final prospectus is filed with the Registrar of Companies, SEBI and the stock exchange where the shares are to be listed. The pricing of a public issue may be decided by the issuing company in consultation with the lead managers of the issue in a fixed price offer, or through a bidding process once the offer is open. 6.1.8 Applying \n\n*Source: NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026.pdf (Page 113)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_221_221",
    "question": "Explain Once the issue closes, the cut-off price is determined based as covered in NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026 (Page 114).",
    "answer": "### Once the issue closes, the cut-off price is determined based\n\n114 Once the issue closes, the cut-off price is determined based on the bids received. All investors who bid at the cut-off price or higher are successful bidders and receive allotment at the cut-off price. Investors who bid lower than the cut-off price will receive the refund of their application amount. Bidding at the cut-off ensures that the investor’s application is always accepted. The issue may be over-subscribed, which means that the bids made at the cut-off price and higher were for a higher number of shares than what was offered. In an over-subscribed issue, the shares will be allotted to an investor on a proportionate basis. There will be a refund made to the extent that the shares allotted are lower than the shares applied for. If subscriptions are lower than the offered number of shares, it is undersubscribed and all applying investors, at or above the cut-off price will receive allotments. The issuer credits the shares to the beneficiary demat account of the successful app\n\n*Source: NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026.pdf (Page 114)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_222_222",
    "question": "Explain Stock exchanges have risk management systems to insure agains as covered in NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026 (Page 119).",
    "answer": "### Stock exchanges have risk management systems to insure agains\n\n119 mitigate the risk of members of the exchange defaulting on payment or delivery obligations. Stock exchanges have risk management systems to insure against the event that members of the exchange may default on payment or delivery obligations. Risk containment mechanisms such as maintenance of adequate capital assets by members and regular imposition of margin payments on trades ensure that damages through defaults are minimised. Exchanges thus enable two distinct functions: high liquidity in execution of trades and guaranteed settlement of executed trades. a. Capital Adequacy Norms In order to be eligible as trading and clearing members, individual and corporate entities have to meet and maintain minimum paid-up capital and net worth norms prescribed by the stock exchanges and SEBI. The Capital Adequacy Requirements consists of two components i.e. the Base Minimum Capital (BMC) and the Additional or Optional Capital related to volume of the business. BMC is the deposit given by the \n\n*Source: NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026.pdf (Page 119)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_223_223",
    "question": "Explain Further, if the traded price of the put option is different f as covered in 12 NISM-Series-VIII Equity Derivatives Certification Examination (Page 123).",
    "answer": "### Further, if the traded price of the put option is different f\n\n122 the call option. Further, if the traded price of the put option is different from this derived fair price, there is an arbitrage opportunity to make a risk-free profit. Note that the put- call parity principle is only applicable to European options. For example, suppose that a stock is trading at Rs.1251 and a call option with a strike price of Rs.1240 and expiring after 1 month is quoting at Rs.47.50. Assume that the interest rate is 8% p.a. What should be the fair price of a one-month put option on the stock with the same strike price? Substituting the numbers in the put-call parity formula, we can derive the fair price of the put option as Rs.28.26. Now suppose that the put is being traded in the market at Rs.23.15. It means that the put is underpriced, thus creating an arbitrage opportunity. What will the arbitrageur do? The arbitrageur will buy the put and the stock, (paying out Rs.23.15 and Rs.1251) and simultaneously short the call option for Rs.47.50. This leaves him with a\n\n*Source: 12 NISM-Series-VIII Equity Derivatives Certification Examination.pdf (Page 123)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_224_224",
    "question": "Explain New Formulation of Open Interest as covered in 12 NISM-Series-VIII Equity Derivatives Certification Examination (Page 125).",
    "answer": "### New Formulation of Open Interest\n\n124 open interest of 2,56,000 contracts, it means that market participants have bought or sold 2,56,000 contracts till date and all these positions are yet to be closed. 5.5.1 New Formulation of Open Interest (OI) Open Interest (OI) is now measured at a portfolio level by computing the net Delta- adjusted open positions across futures and options for an underlying. This will lead to Future markets mirroring underlying markets. We have discussed option greeks in Unit 4 briefly. You can recall that the Delta indicates the sensitivity of a derivative’s price movement relative to its underlying asset. The details of delta value for futures and options are as follows: Position Delta Value Delta Value Interpretation Long Futures +1 Gains ₹ 1 for every ₹ 1 rise in underlying asset Short Futures -1 Loses ₹ 1 for every ₹ 1 rise in underlying asset Long Call 0 to +1 Partial gain when underlying asset rises Short Call 0 to -1 Partial loss when underlying asset rises Long Put 0 to -1 Partial gain \n\n*Source: 12 NISM-Series-VIII Equity Derivatives Certification Examination.pdf (Page 125)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_225_225",
    "question": "Explain Market wide OI decreased to 900 as per new FutEq OI calculati as covered in 12 NISM-Series-VIII Equity Derivatives Certification Examination (Page 126).",
    "answer": "### Market wide OI decreased to 900 as per new FutEq OI calculati\n\n125 overall portfolio, Market wide OI decreased to 900 as per new FutEq OI calculation in comparison to 2800 which is as per Notional OI calculation (Old). It will align equity futures and options market more closely with cash market and strengthen the risk management. You may see the SEBI Circular5 for more details. 5.5.2 Put Call Ratio Total Traded Quantity or traded volume: This is the total number of contracts that have been traded or changed hands during the day. If the traded volume of May index futures today is 2,00,000 contracts, it refers to the number of contracts traded today. Put-call ratio: This is the ratio of trading volume of put options to call options. The ratio is calculated either on the basis of options trading volumes or on the basis of their open interest. Traders can decide whether to buy or sell futures based on changes in the open interest and the futures price. There are four possible scenarios and the trading strategy would differ accordingly: 1. If the futu\n\n*Source: 12 NISM-Series-VIII Equity Derivatives Certification Examination.pdf (Page 126)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_226_226",
    "question": "Explain Entities involved in the trading of futures and options Tradi as covered in 12 NISM-Series-VIII Equity Derivatives Certification Examination (Page 129).",
    "answer": "### Entities involved in the trading of futures and options Tradi\n\n128 Entities involved in the trading of futures and options Trading Member: They are members of Stock Exchanges. They can trade either on behalf of their clients or on their own account. The exchange assigns a trading member ID to each of its trading member. A trading member can have more than one user. The number of users allowed for each trading member is decided by the exchange from time to time. A user must be registered with the exchange where he is assigned a unique user ID. The unique trading member ID is common for all the users of a particular trading member. Therefore, it functions as a reference for all users of a particular trading member. Trading member is responsible for maintaining adequate control over persons having access to the firm’s User IDs. Trading cum Clearing Member: This is a Clearing Member (CM) who is also a Trading Member (TM) of the exchange. Such CMs may clear and settle their own proprietary trades, their clients' trades as well as trades of other Tradin\n\n*Source: 12 NISM-Series-VIII Equity Derivatives Certification Examination.pdf (Page 129)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_227_227",
    "question": "Explain Market Timing of Derivative segment Trading on the derivative as covered in 12 NISM-Series-VIII Equity Derivatives Certification Examination (Page 130).",
    "answer": "### Market Timing of Derivative segment Trading on the derivative\n\n129 Market Timing of Derivative segment Trading on the derivatives segment takes place on all working days of the week between 9:15 am and 3:30 pm. SEBI, with a view to enable integration of trading of various segments of securities market at the level of exchanges, has permitted Stock Exchanges to set their trading hours in the Equity Derivatives Segment between 9:00 AM and 11:55 PM, provided that the Stock Exchange and its Clearing Corporation have in place risk management system and infrastructure commensurate to the trading hours. Corporate Hierarchy In the Futures and options trading software, trading member will have a provision of defining the hierarchy amongst users of the system. This hierarchy comprises: • Corporate Manager • Branch Manager and • Dealer Corporate Manager: As a user, it is the highest level in a trading firm. Corporate Manager can perform all the functions such as order and trade related activities, receiving reports for all branches of the trading member firm\n\n*Source: 12 NISM-Series-VIII Equity Derivatives Certification Examination.pdf (Page 130)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_228_228",
    "question": "Explain National Institute of Securities Markets as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 121).",
    "answer": "### National Institute of Securities Markets\n\n121 distributors, agents or any persons employed or to be employed in the sale and/or distribution of mutual fund products, to have a valid certification from the National Institute of Securities Markets (NISM) by passing NISM Series-V-A: Mutual Fund Distributors Certification Examination. Any entity engaged in sale and/or distribution of mutual fund products, shall also be eligible to offer products under the SIF, subject to such entity fulfilling additional eligibility criteria as specified by SEBI. In order to be eligible to sell or market mutual funds, the following are compulsory:  Obtaining NISM Certification  The individual needs to pass the NISM certification examination mandated by SEBI.  For persons who have attained the age of 50 years or who have at least 10 years of experience in the securities markets in the sale and/ or distribution of mutual fund products as of May 31, 2010, can obtain the certification either by passing the NISM certification examination or qualifyi\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 121)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_229_229",
    "question": "Explain The applicant also needs to sign a declaration, which provide as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 123).",
    "answer": "### The applicant also needs to sign a declaration, which provide\n\n123  The applicant also needs to sign a declaration, which provides for the following: o Correctness and completeness of information provided o Commitment to keep all the transactional information confidential o Commitment to abide by instructions given, as also statutory codes, guidelines and circulars o Not to issue advertisement or publicity material other than that provided by the AMC or pre-approved by the AMC o Ensure that the risk factors are mentioned along with performance and other related information o Provide all the information and documents that the AMC may ask for from time to time o Ensure that all employees who are engaged in selling or marketing of mutual funds have an EUIN. o Undertake not to rebate commission back to investors, or attract investors through the temptation of rebate/gifts, pass back of commission etc. o Power to the AMC to terminate the empanelment at any time o Some AMCs directly empanel only distributors who are likely to generate adequate business\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 123)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_230_230",
    "question": "Explain Further, AMFI has described the commission structure for MFDs as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 124).",
    "answer": "### Further, AMFI has described the commission structure for MFDs\n\n124 the MFDs.51 Further, AMFI has described the commission structure for MFDs which is as follows: Mutual fund distributors receive commission on the investments mobilized by them under Regular Plan of MF schemes from the AMCs with whom they are empaneled. The trail commission is typically paid on monthly basis as per the commission structure decided by the respective AMCs as per their business policy. As per SEBI MF Master Circular issued on 20 March 2026, AMCs shall adopt full trail model of commission in all schemes, without payment of any upfront commission or upfronting of any trail commission, directly or indirectly, in cash or kind, through sponsorships, or any other route. In other words, incentives in any other form to the distributor which is not in the form of trail commission is not permitted as per above regulatory guideline. In short, MFDs are paid only trail commission and, such trail commission can be paid only in monetary terms. Further, in order to discourage mis-sell\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 124)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_231_231",
    "question": "Explain Such indexing of agent commissions to the current value of th as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 125).",
    "answer": "### Such indexing of agent commissions to the current value of th\n\n125 of years, a mutual fund distributor is paid trail commission for as long as the investor’s money is held in the fund. Such indexing of agent commissions to the current value of the investment, and the absence of a time limitation to earning it, are unique benefits that make it attractive for distributors to sell mutual funds. Let us take an example here. A distributor mobilised a sum of Rs. 10 lakhs on a particular day when the scheme’s NAV was Rs. 10.0000. The total units allotted were 1,00,000. In this case (Rs. 10,00,000 / Rs. 10.0000). We have assumed a trail commission rate of 1% p.a. in this case. Given below is the table showing calculation of trail commission for the month of July 2019. (All NAVs are randomly generated, and not of any actual scheme).52 No. of units allotted = 1,00,000 at NAV of Rs. 10.0000 Trail Commission is 1 percent of Value i.e., Rs.10,00,000 and subsequently as the NAV changes, the value changes. Table 6.1 Calculation of trail commission for distributo\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 125)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_232_232",
    "question": "Explain Aug-19 10 as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 126).",
    "answer": "### Aug-19 10\n\n126 21-Aug-19 10.0114 10,01,135.92 27.43 22-Aug-19 9.8527 9,85,267.02 26.99 23-Aug-19 9.9143 9,91,432.35 27.16 24-Aug-19 9.9143 9,91,432.35 27.16 25-Aug-19 9.9143 9,91,432.35 27.16 26-Aug-19 10.1285 10,12,853.10 27.75 27-Aug-19 10.1683 10,16,828.15 27.86 28-Aug-19 10.1171 10,11,710.96 27.72 29-Aug-19 10.0137 10,01,367.16 27.43 30-Aug-19 10.0849 10,08,494.98 27.63 31-Aug-19 10.0849 10,08,494.98 27.63 Total trail commission for the period: 853.13 In the above example, the trail commission is calculated for each day using the below formula: Since the trail commission rate is mentioned as percent per annum, the same needs to be divided by 365 to arrive at the daily trail commission amount. Smart distributors have accumulated a portfolio of loyal investors to whom they offer superior service. The trail commission on these investments ensures a steadily rising income for the distributor. Additional investments from the same investors, and other investors referred by the current investors, he\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 126)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_233_233",
    "question": "Explain SEBI has introduced a revised framework for paying additional as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 127).",
    "answer": "### SEBI has introduced a revised framework for paying additional\n\n127 SEBI has introduced a revised framework for paying additional commission to mutual fund distributors for mobilising investments from new investors. It aims to promote investor inclusion, especially among smaller towns and women investors. 54 The new investments / inflows eligible for the additional commission are: a) New individual investors (new PAN) from B-30 cities, at the mutual fund industry level; b) New women individual investors (new PAN) from both Top 30 and B-30 cities. SEBI has described the following incentive structure for the distributors: a) AMCs shall pay additional commission to distributors for onboarding eligible new investors, subject to the conditions specified by SEBI. b) The structure of such additional commission shall be as under: Investment Mode Commission Structure Lump Sum Investment 1% of the amount of the first application subject to a maximum of ₹2,000, provided the investor remains invested for a minimum period of one year Systematic Investment Plan \n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 127)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_234_234",
    "question": "Explain Transaction Charges The Asset Management Companies as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 128).",
    "answer": "### Transaction Charges The Asset Management Companies\n\n128 6.5.3 Transaction Charges The Asset Management Companies (AMCs) were allowed to pay transaction charges for subscriptions worth more than Rs. 10,000 to the mutual fund distributors. However, as per SEBI's circular issued in August 2025, this transaction charges framework has been withdrawn, thereby removing the following:  The investor-borne transaction charges,  The requirement for investors to pay upfront commissions to distributors. Distributors will be compensated directly by Asset Management Companies (AMCs), in line with SEBI’s view that distributors act as agents of AMCs. No charges will be deducted from investor contributions. However, upfronting of trail commission is allowed only in case of inflows through Systematic Investment Plans (SIPs). 6.5.4 Applicability of GST on distributors commission The Goods and Services Tax (GST) became applicable with effect from July 2017. GST is payable by any person making taxable supplies of goods/services and whose annual turnover ex\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 128)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_235_235",
    "question": "Explain Mutual Funds as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 129).",
    "answer": "### Mutual Funds\n\n129 Mutual Funds/AMCs shall also submit the above data to AMFI. AMFI shall disclose the consolidated data in this regard on its website. In addition to the total commission and expenses paid to distributors, mutual funds / AMCs need to make additional disclosures regarding distributor-wise gross inflows (indicating whether the distributor is an associate or group company of the sponsor(s) of the mutual fund), net inflows, average assets under management and ratio of AUM to gross inflows on their respective website on a yearly basis. In case the data indicates that a distributor has an excessive portfolio turnover ratio, i.e., more than two times the industry average, AMCs conduct an additional due diligence of such distributors. Mutual Funds/ AMCs are required to submit the above data to AMFI and consolidated data with respect to the same will be disclosed on the AMFI website. 6.7 Due Diligence Process by AMCs for Distributors of Mutual Funds55 SEBI has mandated AMCs to put in place a \n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 129)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_236_236",
    "question": "Explain It excludes any distributor of mutual funds who is registered as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 130).",
    "answer": "### It excludes any distributor of mutual funds who is registered\n\n130 any person who holds out himself as an investment adviser, by whatever name called; It excludes any distributor of mutual funds who is registered with an association of asset management companies of mutual funds, providing any investment advice to its clients incidental to its primary activity. This definition makes it clear that any person who holds out as an investment advisor would be covered. So, a distributor cannot call themselves an investment advisor. Further, an investment advisor cannot earn both from advisory as well as distribution commission so this needs to be known as both the activities need to be separated. 6.8.1 Advisory This refers to a service where a distributor represents to offer advice while distributing the product, it will be subject to the principle of ‘appropriateness’ of products to that customer category. Appropriateness is defined as selling only that product that is identified as best suited for investors within a defined upper ceiling of risk appeti\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 130)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_237_237",
    "question": "Explain Any news or media information that leads to unusually large p as covered in NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026 (Page 121).",
    "answer": "### Any news or media information that leads to unusually large p\n\n121 out a detailed check of members trading and reduce their open positions, if necessary. Any news or media information that leads to unusually large price/volume movements are also scrutinized and investigated by surveillance officers of the stock exchange. f. Price Monitoring and Action On surveillance of abnormal price movements, stock exchanges can take the following actions to minimise volatility: ● Imposition of special margins on scrips that have shown unusually large movements in price or volume. Depending on the situation, the margins may be imposed on client-wise net outstanding purchases, or sales or both. ● Circuit filter limits may be reduced to keep prices under control. This will ensure that trading will halt with a smaller rise in prices than usual. ● Shifting a scrip from settlement to the trade-to-trade segment forces members to give/take delivery in that scrip, and so minimises any volatility due to intra-day closing. g. Inspection of Books The stock exchange conduc\n\n*Source: NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026.pdf (Page 121)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_238_238",
    "question": "Explain Whenever a company makes a fresh issue of shares, it has an i as covered in NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026 (Page 122).",
    "answer": "### Whenever a company makes a fresh issue of shares, it has an i\n\n122 Whenever a company makes a fresh issue of shares, it has an impact on the existing shareholders since their proportionate holding in the share capital of the company gets diluted. For example, a company may have 10 lakhs shares of Rs.10 each, amounting to an issued and paid-up capital of Rs. 1 crore. If it issues another 10 lakhs shares, to increase its capital, the proportion held by existing shareholders will come down by half, as the issued and paid-up capital has doubled. This is called as dilution of holdings. To prevent this the Company’s Act requires that a company which wants to raise more capital through an issue of shares must first offer them to the existing shareholders. Such an offer of shares is called a rights issue. The rights shares are offered to the existing investors in a proportion as approved by the board of a company. For example, the company may choose to issue rights at 1 for 1, to double its capital. This means each existing shareholders will get one equit\n\n*Source: NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026.pdf (Page 122)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_239_239",
    "question": "Explain A loss-making company cannot therefore pay a dividend to its as covered in NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026 (Page 123).",
    "answer": "### A loss-making company cannot therefore pay a dividend to its\n\n123 A loss-making company cannot therefore pay a dividend to its shareholder. A company which has failed to redeem its preference shares is prohibited from declaring dividends. Dividends cannot be declared out of the share premium account, revaluation reserve or capital redemption reserve, among others. SEBI has mandated that listed companies shall declare dividends on a per share basis. 6.3.4 Stock Split A stock split is a corporate action where the face value of the existing shares is reduced in a defined ratio. A stock split of 1:5 splits an existing share into 5 shares. Accordingly, the face value of the shares will go down to 1/5th the original face value. For example, if an investor holds 100 shares of a company with a face value of Rs.10 each, a stock split in the ratio of 1:5 will increase the number of shares held by the investor to 500 but the face value of each share will go down to Rs.2. From the company’s perspective, there is no change in its share capital since an increa\n\n*Source: NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026.pdf (Page 123)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_240_240",
    "question": "Explain In a voluntary delisting, the company chooses to get the shar as covered in NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026 (Page 124).",
    "answer": "### In a voluntary delisting, the company chooses to get the shar\n\n124 of the listing agreement by the company. In a voluntary delisting, the company chooses to get the shares delisted by buying back the shares in a reverse book building process. 6.3.7 Mergers and Acquisitions The shareholding pattern of a listed company may change due to a substantial acquisition of shares and voting rights by an acquirer and persons acting in concert with the acquirer. There are SEBI Regulations that provide the opportunity to public shareholders to exit from the company if they choose to do so. 6.3.8 Offer for Sale Offer for sale means an offer by existing investors in the company to sell their shares to the public. In this case there are no new shares issued but existing shares held by the investor are sold. The money from the sale goes to the investor selling the shares and not the company. This route is adopted by companies to give their existing anchor investors an option to exit either partially or fully.\n\n*Source: NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026.pdf (Page 124)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_241_241",
    "question": "Explain Module 2 Sample Questions 1 as covered in NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026 (Page 125).",
    "answer": "### Module 2 Sample Questions 1\n\n125 Module 2 Sample Questions 1. _______ defines the term \"Securities\". a. Securities Contracts (Regulation) Rules, 1957 b. Securities Contracts (Regulation) Act 1956 c. The Depositories Act, 1996 d. SEBI (Issue of Capital and Disclosure Requirements) Regulations, 2018 2. Which of the following is an advantage that institutional investors bring to the financial markets? a. Better ability to source and analyse information relevant to a security b. Lower concentration of holding in a few investors c. Greater accountability since they invest own funds d. All of the above 3. _______ is the market where issuers raise capital by issuing securities to investors for the first time. a. Secondary Market b. Primary Market c. Money Market d. Forward Market 4. The investment of funds by insurance companies is regulated by the norms laid down by _____________. a. RBI for debt investments and SEBI for equity investments b. Securities and Exchange Board of India c. Ministry of Finance d. Insurance Reg\n\n*Source: NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026.pdf (Page 125)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_242_242",
    "question": "Explain Government securities form the largest component of debt mark as covered in NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026 (Page 129).",
    "answer": "### Government securities form the largest component of debt mark\n\n129 non-government entity. Government securities form the largest component of debt market in India as well as world over. Government versus corporate Debt Securities A Government Security (G-Sec) is a tradeable instrument issued by the Central Government or the State Governments. It acknowledges the Government’s debt obligation. Such securities are short term (usually called treasury bills, with original maturities of less than one year) or long term (usually called Government bonds or dated securities with original maturity of more than one year). In India, the Central Government issues both treasury bills and bonds or dated securities while the State Governments issue only bonds or dated securities, which are called the State Government Securities (SGSs). G-Secs carry practically no risk of default and, hence, are called risk-free gilt-edged instruments. A key source of funds for corporates is debt financing. Companies issue debt securities of various maturity profile. Many of these\n\n*Source: NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026.pdf (Page 129)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_243_243",
    "question": "Explain Orders are stored in price-time priority in various books in as covered in 12 NISM-Series-VIII Equity Derivatives Certification Examination (Page 132).",
    "answer": "### Orders are stored in price-time priority in various books in\n\n131 different 'books'. Orders are stored in price-time priority in various books in the following sequence: • Best Price • Within Price, by time priority. The best buy order will match with the best sell order. An order may match partially with another order resulting in multiple trades. For order matching, the best buy order is the one with highest price and the best sell order is the one with lowest price. This is because the computer views all buy orders available from the point of view of a seller and all sell orders from the point of view of the buyers in the market. Price Band There are no price bands applicable in the derivatives segment. However, in order to prevent erroneous order entry, operating ranges and day minimum/maximum ranges are kept as below: • For Index Futures: at 10% of the base price • For Futures on Individual Securities: at 10% of the base price • For Index and Stock Options: A contract specific price range based on its delta value is computed and updated dail\n\n*Source: 12 NISM-Series-VIII Equity Derivatives Certification Examination.pdf (Page 132)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_244_244",
    "question": "Explain Re-introduction of excluded stocks as covered in 12 NISM-Series-VIII Equity Derivatives Certification Examination (Page 136).",
    "answer": "### Re-introduction of excluded stocks\n\n135 Re-introduction of excluded stocks: A stock which is excluded from derivatives trading may become eligible once again. In such instances, the stock is required to fulfill the eligibility criteria for six consecutive months to be re-introduced for derivatives trading. 6.3 Selection criteria of Index for trading Eligibility criteria of Indices The Exchange may consider introducing derivative contracts on an index, if weightage of constituent stocks of the index, which are individually eligible for derivatives trading, is at least 80%. However, no single ineligible stock in the index shall have a weightage of more than 5% in the index. The index on which futures and options contracts are permitted shall be required to comply with the eligibility criteria on a continuous basis. The Exchange shall check whether the index continues to meet the aforesaid eligibility criteria on a monthly basis. If the index fails to meet the eligibility criteria for three consecutive months, then no fresh\n\n*Source: 12 NISM-Series-VIII Equity Derivatives Certification Examination.pdf (Page 136)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_245_245",
    "question": "Explain The revised strike prices would be applicable from the ex-div as covered in 12 NISM-Series-VIII Equity Derivatives Certification Examination (Page 140).",
    "answer": "### The revised strike prices would be applicable from the ex-div\n\n139 • The revised strike prices would be applicable from the ex-dividend date specified by the exchange. Merger / Demerger On announcement of the record date for merger/demerger, the last cum-date for merger/demerger would be determined by the Exchange/ Clearing Corporation. The date of expiration of all contracts in the underlying which shall cease to exist subsequent to the merger/demerger, shall be the last cum date, which shall be informed to the members. • Pursuant to the announcement of the record date, no fresh month contracts on Futures and Options would be introduced in the underlying which shall cease to exist, subsequent to the merger/demerger. • Un-expired contracts in the underlying, which shall cease to exist subsequent to the merger/demerger, outstanding as on last cum-date shall be compulsorily settled at the settlement price. The settlement price shall be the last available closing price of such underlying in the Capital Market segment of the Exchanges, on the last cum\n\n*Source: 12 NISM-Series-VIII Equity Derivatives Certification Examination.pdf (Page 140)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_246_246",
    "question": "Explain Do mutual fund distributors advise their clients as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 132).",
    "answer": "### Do mutual fund distributors advise their clients\n\n132 6.8.3 Do mutual fund distributors advise their clients? (See Box 6.8.3) Box. 6.8.3 Do mutual fund distributors advise their clients SEBI Investor Adviser Regulations, 2013 exempt distributors of mutual funds from registration as investment advisers, so long as the distributor is providing any investment advice to one’s clients incidental to the primary activity of distribution of funds. At the same time, the due diligence process mentioned above also defines the customer relationships or transactions only in two ways, viz. advisory, or execution only. In both cases, however, the common thing for the mutual fund distributor is to see whether the product is suitable for the client or not. No third categorization of customer relationships or transactions is allowed. The distributor must perform an analysis of suitability. Ensuring suitability is also a part of the SEBI (Prohibition of Fraudulent and Unfair Trade Practices relating to securities market) 2003. This amendment to the regu\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 132)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_247_247",
    "question": "Explain AMFI from time to time as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 135).",
    "answer": "### AMFI from time to time\n\n135 commission as per the guidelines specified by SEBI/AMFI from time to time. A distributor can initiate a change in the distributor code in the folios of one’s clients on account of any of the following: i. Change in the name/legal status of the distributor (such as an individual MF distributor converting his MF distribution business to a partnership firm, a partnership firm converting itself into Limited Liability Partnership (LLP), a private limited company converting itself into a public limited company or vice versa; ii. Merger/acquisition/consolidation/transfer of business/new code acquired within the same group in case of non-individual distributors; iii. Transfer of AUM consolidation initiative within the same family/close relatives in case of individual distributors; and iv. Transfer of business by individual distributors In no other circumstances, such a change would be allowed. At the same time, the transfer of AUM can happen only if the entire AUM is getting transferred fr\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 135)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_248_248",
    "question": "Explain CHAPTER 7 as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 137).",
    "answer": "### CHAPTER 7\n\n137 CHAPTER 7: NET ASSET VALUE, TOTAL EXPENSE RATIO AND PRICING OF UNITS 7.1 Fair Valuation Principles An investor in a mutual fund scheme is the beneficial owner of the units one has bought. Expand this further, and it means that the ownership of the mutual fund scheme is collectively in the hands of all the investors at any point in time. At the same time, the investors can sell their units and new investors can buy. Thus, periodically, the ownership could also change. In such a case, it becomes very important that any investor in the scheme gets a fair price for one’s investments. In order to ensure such fair treatment to all investors, SEBI has laid down certain fair valuation principles. The asset management companies are required to compute and carry out a valuation of investments made by its scheme(s) in accordance with the investment valuation norms specified in the Seventh Schedule of SEBI (Mutual Funds) Regulation 2026. The primary objective behind the introduction of these p\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 137)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_249_249",
    "question": "Explain Principle No as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 138).",
    "answer": "### Principle No\n\n138 Principle No.2: The policies and procedures approved by the Board of the Asset Management Company shall identify the methodologies that will be used for valuing each type of securities/assets held by the mutual fund schemes. Investment in new type of securities/assets by the mutual fund scheme shall be made only after establishment of the valuation methodologies for such securities with the approval of the Board of the asset management company. Principle No.3: The assets held by the mutual funds shall be consistently valued according to the policies and procedures. The policies and procedures shall describe the process to deal with exceptional events where market quotations are no longer reliable for a particular security. Principle No.4: The asset management company shall provide for the periodic review of the valuation policies and procedures to ensure the appropriateness and accuracy of the methodologies used and its effective implementation in valuing the securities/assets. The\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 138)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_250_250",
    "question": "Explain Board of Trustees and the Board of the asset management compa as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 139).",
    "answer": "### Board of Trustees and the Board of the asset management compa\n\n139 policies and procedures in order to value the assets/ securities at fair value provided that: any deviation from the disclosed valuation policy and procedures may be allowed with appropriate reporting to Board of Trustees and the Board of the asset management company and appropriate disclosures to investors. Principle No.8: The asset management company shall have policies and procedures to detect and prevent incorrect valuation. Principle No.9: Documentation of rationale for valuation including inter scheme transfers shall be maintained and preserved by the asset management company as per Seventh Schedule of SEBI (Mutual Fund) Regulations, 2026 to enable audit trail. Principle No.10: In order to have fairness in the valuation of debt and money market securities, the asset management company shall take into consideration prices of trades of same security or similar security reported at all available public platform. In addition to the above, a mutual fund may value its investments a\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 139)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_251_251",
    "question": "Explain There should, however, be no objection for all scrips being v as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 140).",
    "answer": "### There should, however, be no objection for all scrips being v\n\n140 company to select the appropriate stock exchange, but the reasons for the selection should be recorded in writing. There should, however, be no objection for all scrips being valued at the prices quoted on the stock exchange where a majority in value of the investments are principally traded. c. Once a stock exchange has been selected for valuation of a particular security, the asset management company shall record reasons for the change of the exchange in writing. d. When on a particular valuation day, security has not been traded on the selected stock exchange, the value at which it is traded on another stock exchange may be used. e. When a security is not traded on any stock exchange on a particular valuation day, the value at which it was traded on the selected stock exchange or any other stock exchange, as the case may be, on the earliest previous day may be used provided such date is not more than thirty days prior to the valuation date. 2. Non-traded securities other than mo\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 140)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_252_252",
    "question": "Explain There are PMS and AIF products on distressed securities as covered in NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026 (Page 132).",
    "answer": "### There are PMS and AIF products on distressed securities\n\n132 hedge fund managers as they have deep experience in valuation and credit analysis. There are PMS and AIF products on distressed securities. 7.8 Other investment opportunities Art and paintings and rare collectibles are emerging as an attractive long-term investment opportunity. This category of investment has been generating moderate return in the long term. It also has low correlation with financial investment like equities and bonds. Hence it provides a good risk diversification benefit. However, these are big ticket investments. Also, art is not a standard investment product as each work is unique. The market for the same is unregulated. These investments do not provide any income and just like gold, capital appreciation is the only way of reward. In terms of liquidity, this category is relatively more illiquid. To make the rewarding investment decisions, specialized knowledge in arts is more crucial than in traditional financial assets due to higher levels of information asymme\n\n*Source: NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026.pdf (Page 132)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_253_253",
    "question": "Explain They are also required to disclose any conflict of interest as covered in NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026 (Page 133).",
    "answer": "### They are also required to disclose any conflict of interest\n\n133 They are also required to disclose any conflict of interest. Advisers do basic risk profiling, assess the needs and requirements of the investors, understand their financial health and develop ‘financial plans’. They help in inculcating a sense of discipline in investors. Thus Investment advisers can help investors create an optimum investment portfolio and help them in making rational investment decisions. Investments through managed portfolios Alternatively, investors can invest through investment vehicles which pool money from investors and invest in a variety of securities and other investments on their behalf. In other words, investors make indirect investments. These investment vehicles are professionally managed. Through these managed portfolios they can avail the professional expertise at much lower costs. The following are examples of managed portfolio solutions available to investors in India:  Mutual Funds (MFs)  Alternative Investment Funds (AIFs)  Portfolio Managers\n\n*Source: NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026.pdf (Page 133)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_254_254",
    "question": "Explain Market risk Market risks arise due to the fluctuations in the as covered in NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026 (Page 136).",
    "answer": "### Market risk Market risks arise due to the fluctuations in the\n\n136 8.3.1. Market risk Market risks arise due to the fluctuations in the prices of equity shares due to various market related dynamics. These factors affect all the listed, market-traded assets, irrespective of their business sector. The degree of impact may be different. Beta is a proxy measure for market risk. Market risks cannot be diversified away, though it can be hedged. 8.3.2. Sector specific risk Risks due to sector specific factors are not part of market risks. These risks can be diversified away by investing in different business sectors. Sector specific risks arise due to factors that affect the performance of businesses in a particular sector/industry. Factors affecting certain sectors might not impact certain other sectors. Such risks are also called “idiosyncratic risks”. Say for instance there are restrictions on the movement of international tourists, the airline industry and hospitality industry are going to be affected. But industries and business sectors dependent o\n\n*Source: NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026.pdf (Page 136)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_255_255",
    "question": "Explain Are such governance structures properly implemented and execu as covered in NISM-Series-XV-Research Analyst Workbook - September 2026 (Page 131).",
    "answer": "### Are such governance structures properly implemented and execu\n\n131 (viii) Are such governance structures properly implemented and executed? Because an analyst tries to find answers to these questions, several follow-up questions may arise to understand the company in greater detail. Analysts should ensure that they go to the depth to find the relevant answers rather than accept superficial answers. Although many of the questions listed above are qualitative in nature, analysts should try to obtain the necessary data that substantiates their findings. 7.2 Understand Business and Business Models Equity investing is all about part ownership in a business. Therefore, it is important to understand the business or business model of the company before investing in it. Accordingly, starting point of qualitative research on any business must be questions such as: • What does company do and how does it do? • Who are the customers and why do customers buy those products and services? • How does the company serve these customers? Almost all successful fund ma\n\n*Source: NISM-Series-XV-Research Analyst Workbook - September 2026.pdf (Page 131)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_256_256",
    "question": "Explain Lack of succession planning can create trouble if the current as covered in NISM-Series-XV-Research Analyst Workbook - September 2026 (Page 139).",
    "answer": "### Lack of succession planning can create trouble if the current\n\n139 management. Lack of succession planning can create trouble if the current management has to be replaced for any reason whatsoever. 7.6.2 Evaluating corporate governance Corporate governance refers to rules, processes, and procedures that are followed in the management and operations of a firm. The objective of a good corporate governance standard is to ensure that the company is run well to take care of all the stakeholders including shareholders, lenders, employees, suppliers, and customers. Regulatory standards on corporate governance focus on protection of investors with additional focus on minority or non-promoter shareholders. In India, SEBI’s Clause 49 of listing agreement sets the corporate governance standards. It is important to understand that the regulatory standards are the minimum standards a company must follow. Some companies may set higher standards for themselves. A company following strong corporate governance standards would be able to prevent agency risk or at t\n\n*Source: NISM-Series-XV-Research Analyst Workbook - September 2026.pdf (Page 139)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_257_257",
    "question": "Explain Accordingly, it is important to check if the auditor remunera as covered in NISM-Series-XV-Research Analyst Workbook - September 2026 (Page 140).",
    "answer": "### Accordingly, it is important to check if the auditor remunera\n\n140 business group. Accordingly, it is important to check if the auditor remuneration for all the services they provide to the group/entity is less than 10% of their overall income. (v) Auditor rotation: It is necessary that auditors are rotated once in five years. This would ensure that there is an opportunity to find any facts concealed by the management in connivance with an auditor. (vi) Audit committee composition: The audit committee is responsible for reviewing the financial statements of the company and for nominating the auditors. Ideally, the audit committee should comprise entirely of independent directors. SEBI regulation requires at least 2/3rd of the members to be independent. (vii) Related party transactions: It is important to prevent unscrupulous related party transaction that can enrich promoter group or other majority shareholders at the cost of minority shareholders. Ideally all material related party transactions should be presented to the audit-committee for pre-a\n\n*Source: NISM-Series-XV-Research Analyst Workbook - September 2026.pdf (Page 140)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_258_258",
    "question": "Explain Taxable securities transaction Rates Payable by Sale of a fut as covered in 12 NISM-Series-VIII Equity Derivatives Certification Examination (Page 141).",
    "answer": "### Taxable securities transaction Rates Payable by Sale of a fut\n\n140 Taxable securities transaction Rates Payable by Sale of a futures in securities 0.05 per cent Seller – on the price at which such futures is traded Transaction Charges - Transaction charges are fees levied on trades conducted through stock exchanges. The exchanges have specified structures for these charges, which vary depending on the type of trade, such as equity, futures, or options. Transaction charges are levied on both the buy and sell sides of the transaction. For options, they are charged on the premium. One should always refer to the respective exchange notifications/circulars to ascertain prevalent transaction charges. IPFT Charges – The IPFT (Investor Protection Fund Trust) is created by the stock exchanges to make up for investors' claims when defaulters' trading member assets are not enough to cover the Investor claims. This fund also focuses on promoting investor education, awareness, and research. One may visit the respective exchange website to ascertain the current\n\n*Source: 12 NISM-Series-VIII Equity Derivatives Certification Examination.pdf (Page 141)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_259_259",
    "question": "Explain The best buy price is Rs as covered in 12 NISM-Series-VIII Equity Derivatives Certification Examination (Page 142).",
    "answer": "### The best buy price is Rs\n\n141 5,700 16.55 16.85 5,700 11,400 16.50 16.90 2,850 5,700 16.45 16.95 5,700 2,850 16.40 17.00 8,550 The best buy price is Rs.16.60 while the best sell price is Rs.16.80. If some investor is in a hurry to buy the option, he will have to buy it at the ask price of 16.80. Similarly, an investor who wants to immediately sell an option or square off his long position, will receive the bid price of 16.60. An investor who buys the option at a premium of Rs.16.80 and immediately squares up the position at 16.60 would incur a loss of Rs.0.20 per lot. This gap between the bid and ask prices is known as the bid-ask spread. The bid-ask spread tends to be larger for illiquid stocks which have lesser participation by traders. Impact cost is a measure of the cost incurred due to the bid-ask spread. Again, the larger the bid-ask spread, larger would be the impact cost. Example: Cost of trading Suppose a trader takes a short position of 1 lot of index futures at the futures price of 17500. The lot siz\n\n*Source: 12 NISM-Series-VIII Equity Derivatives Certification Examination.pdf (Page 142)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_260_260",
    "question": "Explain The biggest advantage of algorithmic trading is that because as covered in 12 NISM-Series-VIII Equity Derivatives Certification Examination (Page 143).",
    "answer": "### The biggest advantage of algorithmic trading is that because\n\n142 considers the changing market conditions such as security prices, traded volumes, time of the day, etc. and dynamically places buy and sell orders in the market. The biggest advantage of algorithmic trading is that because placing of buy-sell orders is automatic and computer-driven, the individual trader’s emotions are not allowed to affect his/her trading decisions. Another huge advantage is that algorithmic trading reduces the overall time taken for order execution, because computers can place orders at far higher speeds than human operators sitting at trading terminals. High-frequency trading is an offshoot of algo trading which allows a trader to make tens of thousands of trades per second. Algo trading is mainly used by institutional investors and large brokers to cut down their trading costs. It is observed that many unregulated platforms have started offering algorithmic trading services and strategies to investors for automated execution of their trades. In many cases, such\n\n*Source: 12 NISM-Series-VIII Equity Derivatives Certification Examination.pdf (Page 143)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_261_261",
    "question": "Explain Two Factor Authentication as covered in 12 NISM-Series-VIII Equity Derivatives Certification Examination (Page 144).",
    "answer": "### Two Factor Authentication\n\n143 Two Factor Authentication (2FA) Any user who is accessing API should have two layers of verification (e.g. password + OTP). Algo ID Exchange will assign a unique identifier to each registered algo for the purpose of surveillance. Kill Switch An emergency function and the last level of defence against any Algorithm malfunction. It is expected to automatically trigger a halt on trading activity based on pre-defined conditions. Particulars Description Orders per Second (OPS) Low Frequency Algo (≤ 10 OPS) • Registration not required • Generic Algo ID High Frequency Algo (> 10 OPS) • Registration mandatory via broker • Unique exchange ID User Eligibility Allowed to share within family (self, spouse, dependent children and dependent parents only) with 2FA verification. API Access • Open APIs not allowed • Mapped to broker approved Static IP mapped to API key • Multiple API Keys allowed, segregate registered or unregistered algo Security • OAuth permitted only • Mandatory 2FA Brokers’ Rol\n\n*Source: 12 NISM-Series-VIII Equity Derivatives Certification Examination.pdf (Page 144)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_262_262",
    "question": "Explain Introduction of Investor Risk Reduction Access as covered in 12 NISM-Series-VIII Equity Derivatives Certification Examination (Page 147).",
    "answer": "### Introduction of Investor Risk Reduction Access\n\n146 6.8 Introduction of Investor Risk Reduction Access (IRRA) platform8: The Investor Risk Reduction Access (IRRA) platform is designed to protect investors from technical glitches and unforeseen outages that can make a trading member's site inaccessible. It's intended to provide an alternative when both the primary trading platform and the disaster recovery sites are experiencing challenges. Salient features of this platform are outlined below: • It is a joint platform developed by the exchanges to provide the investors an opportunity to square off/close the open positions and /or cancel pending orders in case of disruption of trading services provided by the Trading Member. • The IRRA service shall support multiple segments across multiple exchanges. • TMs, upon facing technical glitches which lead to disruption of trading services, can request for enablement of the IRRA service as per the procedures specified by the stock exchanges from time to time and IRRA shall be enabled on rece\n\n*Source: 12 NISM-Series-VIII Equity Derivatives Certification Examination.pdf (Page 147)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_263_263",
    "question": "Explain Stock brokers shall inform about the technical glitch to the as covered in 12 NISM-Series-VIII Equity Derivatives Certification Examination (Page 148).",
    "answer": "### Stock brokers shall inform about the technical glitch to the\n\n147 • Stock brokers shall inform about the technical glitch to the stock exchanges immediately but not later than 1 hour from the time of occurrence of the glitch. • Stock brokers shall submit a Preliminary Incident Report to the Exchange within T+1 day of the incident (T being the date of the incident). The report shall include the date and time of the incident, the details of the incident, effect of the incident and the immediate action taken to rectify the problem. • Stock brokers shall submit a Root Cause Analysis (RCA) Report (as per format specified by SEBI) of the technical glitch to stock exchange, within 14 days from the date of the incident. • RCA report submitted by the stock brokers shall, inter-alia, include time of incident, cause of the technical glitch (including root cause from vendor(s), if applicable), duration, chronology of events, impact analysis and details of corrective/ preventive measures taken (or to be taken), restoration of operations etc. • Increasing numb\n\n*Source: 12 NISM-Series-VIII Equity Derivatives Certification Examination.pdf (Page 148)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_264_264",
    "question": "Explain Further, as these segments are interoperable, taking offsetti as covered in 12 NISM-Series-VIII Equity Derivatives Certification Examination (Page 149).",
    "answer": "### Further, as these segments are interoperable, taking offsetti\n\n148 products are available on another trading venue, then participants can hedge their open positions by taking offsetting positions in identical or correlated indices on other exchange. Further, as these segments are interoperable, taking offsetting positions in other trading venue would net off such open positions for end clients and release the margin. Hence, no separate treatment is required for such category of products. ii. Scrips exclusively listed on an exchange: To ensure continuity, exchanges may create reserve contracts for scrips (i.e. exclusively listed scrips on other exchange) and single stock derivatives not traded on their exchange (and available on other exchange), to be invoked at the time of outage on the other exchange. iii. Index derivatives products not having correlated index derivatives products on another exchange: Exchange which does not have a highly correlated index derivatives product with one available on other exchange may consider creating such an index\n\n*Source: 12 NISM-Series-VIII Equity Derivatives Certification Examination.pdf (Page 149)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_265_265",
    "question": "Explain Pari passu with an existing instrument which is traded, the v as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 141).",
    "answer": "### Pari passu with an existing instrument which is traded, the v\n\n141 equity instrument would be traded Pari passu with an existing instrument which is traded, the value of the latter instrument can be adopted after an appropriate discount of the non- tradability of the instrument during the period preceding the conversion while valuing such instruments, the fact whether the conversion is optional should also be factored in; iii. in respect of warrants to subscribe for shares attached to instruments, the warrants can be valued at the value of the share which would be obtained on the exercise of the warrant as reduced by the amount which would be payable on exercise of the warrant. A discount similar to the discount to be determined in respect of convertible debentures [as referred to above] must be deducted to account for the period which must elapse before the warrant can be exercised; 3. Value of Gold: the gold held by a gold exchange traded fund scheme shall be valued at the AM fixing price of London Bullion Market Association (LBMA) in US dollars\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 141)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_266_266",
    "question": "Explain Particulars Amount as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 142).",
    "answer": "### Particulars Amount\n\n142 Particulars Amount (Rs. crore) Liabilities Unit Capital (20 crore units of Rs 10 each) 200 Profits {Rs 8 crore (interest and dividend received) minus Rs 4 crore (expenses paid) minus Rs 1 crore (expenses payable)} 3 Capital Appreciation on Investments held (10 percent of Rs 140 crore) 14 Unit-holders’ Funds in the Scheme 217 Expenses payable 1 Scheme Liabilities 218 Assets Market value of Investments (Rs 140 crore + 10 percent) 154 Bank Deposits and money market instruments {Rs 60 crore (original) plus Rs 8 crore (interest and dividend received) minus Rs 4 crore (expenses paid)} 64 Scheme Assets 218 The unitholders’ funds in the scheme are commonly referred to as “net assets”. The assets of the scheme are the investments held by it. This along with the accrued income that includes dividend or interest due on securities held in the portfolio but not yet received, and receivables, such as the amount due on shares sold, constitute the total assets. The scheme may have some short-term \n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 142)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_267_267",
    "question": "Explain Unit-holders as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 143).",
    "answer": "### Unit-holders\n\n143 Unit-holders’ Funds in the Scheme (Net Assets) ÷ No. of outstanding Units In the above example, it can be calculated as: Rs 217 crore ÷ 20 crore i.e., Rs 10.85 per unit. An alternate formula for calculating NAV is: (Total Assets minus Liabilities other than to Unitholders) ÷ No. of outstanding Units i.e., (Rs 218 crore – Rs 1 crore) ÷ 20 crore i.e., Rs 10.85 per unit. From the above, it follows that: a. Higher the interest, dividend and capital gains earned by the scheme, higher would be the NAV. b. Higher the appreciation in the investment portfolio, higher would be the NAV. c. Lower the expenses, higher would be the NAV. The summation of these three parameters gave us the profitability metric as being equal to: (A)+ Interest income (B) + Dividend income (C) + Realized capital gains (D) + Valuation gains (E) – Realized capital losses (F) – Valuation losses (G) – Scheme expenses Example 1: Calculate the NAV given the following information:  Value of stocks: Rs. 150 crores  Value \n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 143)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_268_268",
    "question": "Explain Example 2 as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 144).",
    "answer": "### Example 2\n\n144 Example 2: Calculate the NAV given the following information:  Value of stocks: Rs. 230 crores  Value of money market instruments: Rs. 5 crores  Dividend accrued but not received: Rs. 2.39 crore  Amount payable on purchase of shares: Rs. 7.5 crore  Amount receivable on sale of shares: Rs. 2.34 crore  Fees payable: Rs. 0.41 crore  No. of outstanding units: 2.65 crore NAV = (Current value of investments held + Income accrued + Current assets – Current liabilities – Accrued expenses) / No. of outstanding units Income accrued is the dividend declared but not received. Expenses accrued include fees payable. The NAV is calculated as: NAV = (230 + 5 + 2.39 + 2.34 – 7.5 – 0.41) / 2.65 = 231.82 / 2.65 = Rs. 87.48 7.2.3 Mark to Market The process of valuing each security in the investment portfolio of the scheme at its current market value is called ‘mark to market’ i.e., marking the securities to their market value. Why is this done? The NAV is meant to reflect the true worth of each\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 144)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_269_269",
    "question": "Explain CASE 1 Assume an investor buys 100 units when the NAV is Rs as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 145).",
    "answer": "### CASE 1 Assume an investor buys 100 units when the NAV is Rs\n\n145 CASE 1 Assume an investor buys 100 units when the NAV is Rs. 15 and the units are issued to him at the face value of Rs. 10. Post the purchase, the schemes numbers will be as follows: Particulars Value Calculation Unit Capital Rs. 101000 Rs. {100000 + (100 * 10)} No. of outstanding units 10100 units (10000 + 100) units OR (Rs. 101000 / Rs. 10 per unit) Net Assets Rs. 151000 Rs. {150000 + (100 * 10)} Net Asset Value (NAV) Rs. 14.95 Rs. (151000 / 10100) CASE 2 Assume an investor redeems 100 units when the NAV is Rs. 15 and the units are redeemed at the face value of Rs. 10. Post the redemption the schemes numbers will look as follows: Particulars Value Calculation Unit Capital Rs. 99000 Rs. {100000 – (100 * 10)} No. of outstanding units 9900 units (10000 – 100) units OR (Rs. 99000 / Rs. 10 per unit) Net Asset Rs. 149000 Rs. {150000 – (100 * 10)} Net Asset Value Rs. 15.05 Rs. (149000 / 9900) Issuing fresh units at a price lower than the NAV will result in the post issue NAV coming dow\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 145)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_270_270",
    "question": "Explain Investment and Advisory Fees are charged to the scheme by the as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 146).",
    "answer": "### Investment and Advisory Fees are charged to the scheme by the\n\n146 Investment and Advisory Fees are charged to the scheme by the AMC. The details of such fees are fully disclosed in the Scheme Information Document. The asset management company shall pay charges or commission or fees related to distribution of mutual fund schemes in the manner as may be specified by SEBI from time to time. Recurring Expenses 1. In addition to the investment and advisory fee, the AMC may charge the mutual fund scheme with recurring expenses including: (a) marketing and selling expenses including fees, commission and charges towards distribution of mutual fund schemes, if any; (b) brokerage cost incurred towards execution of trades; (c) registrar services for transfer of units sold or redeemed; (d) fees and expenses of trustees; (e) audit fees; (f) custodian fees; (g) costs related to investor communication; (h) costs of fund transfer from location to location; (i) costs of providing account statements and Income Distribution cum Capital Withdrawal payout/redemption \n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 146)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_271_271",
    "question": "Explain SEBI Mutual Fund Regulations,2026 as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 147).",
    "answer": "### SEBI Mutual Fund Regulations,2026\n\n147 specified in the SEBI Mutual Fund Regulations,2026. 3. The total expense ratio of the scheme excluding issue or redemption expenses, whether initially borne by the mutual fund or by the asset management company, but including the investment management and advisory fee shall be subject to the following limits: (a) in case of fund of funds scheme • Investing in liquid schemes, index fund scheme and exchange traded funds; the total expense ratio of the scheme including weighted average of the total expense ratio levied by the underlying scheme(s) shall not exceed 0.90 per cent of the daily net assets of the scheme. • Investing a minimum of sixty-five per cent of assets under management in equity- oriented schemes as per scheme information document, the total expense ratio of the scheme including weighted average of the total expense ratio levied by the underlying scheme(s) shall not exceed 2.10 percent of the daily net assets of the scheme. • Investing in schemes other than as specifi\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 147)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_272_272",
    "question": "Explain SEBI from time to time as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 149).",
    "answer": "### SEBI from time to time\n\n149 commission in the manner as specified by SEBI from time to time.61 AMCs need to prominently disclose on a daily basis, the TER (scheme wise, date wise) of all schemes under a separate head – “Total Expense Ratio of Mutual Fund Schemes” on their website and on the website of AMFI in downloadable spreadsheet format. 7.2.5 Valuation of perpetual bonds Mutual funds invest in different types of debt instruments. Some of them have features that are subordinate to equity that means that they absorb losses before equity. Many others are convertible to equity if a specific event is triggered and there has to for absorption of losses. Additional Tier 1 and Tier 2 bonds that are issued by banks and are perpetual in nature, fall under this category. These are also popularly known as AT 1 or Tier 2 bonds. SEBI has imposed limits on the exposure that a fund can take to these bonds. No mutual fund shall own more than 10% of such types of bonds issued by a single issuer. In addition, a mutual fund\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 149)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_273_273",
    "question": "Explain In order to provide for a glide path towards the final valuat as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 150).",
    "answer": "### In order to provide for a glide path towards the final valuat\n\n150 In order to provide for a glide path towards the final valuation, it has been decided that there would be a phased movement towards the 100-year maturity date valuation. It would be as under; Macaulay Duration for the bonds would be calculated based on the deemed residual maturity as per the table above. In addition, if on the call date the issuer does not exercise the call option then the valuation and the Macaulay Duration would be calculated considering the date of maturity as 100 years from the date of issue for AT 1 bonds and contractual maturity for AT 2 bonds. Also, if the non-exercise of the call is due to the financial stress of the issuer or there is some bad news then this has to be reflected in the valuation. Moreover, in order to align the valuation methodology, SEBI has decided that the valuation of AT-1 Bonds by Mutual Funds shall be done on Yield to Call basis.62 7.3 Dividends & Distributable Reserves As seen earlier, in the calculation of net assets, investments ar\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 150)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_274_274",
    "question": "Explain Although ESG framework appears to be more focused on ethical as covered in NISM-Series-XV-Research Analyst Workbook - September 2026 (Page 143).",
    "answer": "### Although ESG framework appears to be more focused on ethical\n\n143 Although ESG framework appears to be more focused on ethical criteria than financial criteria, the proponents of the framework cite several financial advantages that can accrue to companies following ESG framework: (i) Companies focused on environment face minimum disruption on account of regulatory intervention of environmental activism. (ii) Companies working towards social cause generate positive recall value in the society which can make it easy for them to recruit employees and attract customers. (iii) Strong corporate governance practice reduces risk perception and in turn reduces the cost of capital for that organization. Equity analysts can include discussion on ESG parameters so that it can guide investors who care for ESG factors. The Securities and Exchange Board of India (SEBI) has proposed strengthening regulations on environmental, social and governance disclosures by listed entities to enhance their credibility and has named the top 1,000 listed companies to make ESG\n\n*Source: NISM-Series-XV-Research Analyst Workbook - September 2026.pdf (Page 143)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_275_275",
    "question": "Explain Thus, sales of Toyota group in rest of the world including Ch as covered in NISM-Series-XV-Research Analyst Workbook - September 2026 (Page 147).",
    "answer": "### Thus, sales of Toyota group in rest of the world including Ch\n\n147 independent entity i.e., sales in Japan. Thus, sales of Toyota group in rest of the world including China, India or North America or any other part of the world done through the subsidiary will not reflect in their sales. Therefore, companies which have invested in subsidiaries are required to present both consolidated financial statements and standalone financial statements. In consolidated financial statement, all companies that are controlled by a company are treated as part of a single group. Thus, it combines the financial performance of all the group companies together and presents it as part of a single financial statement. It is important to note that one company can control another company by owning more than 50% of the voting rights or by having the right to appoint majority of the board of directors. Company that controls another company is generally referred as the holding company or the parent company. The company that is being controlled is referred a subsidiary. Ther\n\n*Source: NISM-Series-XV-Research Analyst Workbook - September 2026.pdf (Page 147)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_276_276",
    "question": "Explain XYZ NIFTY May contract 1000 2000 as covered in 12 NISM-Series-VIII Equity Derivatives Certification Examination (Page 153).",
    "answer": "### XYZ NIFTY May contract 1000 2000\n\n152 XYZ NIFTY May contract 1000 2000 (1000) 2000 1000 1000 3000 4000 (1000) Long 1000 Short 2000 Clearing member A’s open position for Nifty May contract is: Member Long Position Short Position PQR 5000 0 XYZ 1000 2000 Total for A 6000 2000 Here in the above example PQR’s Long Position is arrived by summing up net position of his proprietary position (i.e., 2000) and net positions of both his clients 1 & 2 (i.e., 1000 and 2000 respectively). Similarly, we have calculated the long and short positions of XYZ. Clearing member’s open position is arrived by adding long positions and short positions of both the clients (i.e., 6000 long open positions and 2000 short open positions). 7.3 Interoperability of clearing corporations Stock exchanges in India used to have their own clearing corporations to clear and settle the trades that take place on the trading platform of the respective exchange. Market participants who wish to trade on another exchange platform were required to take the members\n\n*Source: 12 NISM-Series-VIII Equity Derivatives Certification Examination.pdf (Page 153)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_277_277",
    "question": "Explain In case of futures contracts which are not traded during the as covered in 12 NISM-Series-VIII Equity Derivatives Certification Examination (Page 155).",
    "answer": "### In case of futures contracts which are not traded during the\n\n154 In case of futures contracts which are not traded during the last half an hour on a day, a theoretical daily settlement price is computed as: F = S * ert, where: F = theoretical futures price, S = value of the underlying index/individual security, r = rate of interest (may be the relevant MIBOR rate or such other rate as may be specified) and t = time to expiration. Settlement of daily MTM: The daily MTM of all futures contracts is cash-settled. The pay- in and pay-out of daily MTM settlement is effected before start of market hours on the next day as per the settlement schedule specified by the clearing corporation. The settlement takes place by debit/credit of the clearing accounts of clearing members with the respective clearing bank. (B) Final settlement of futures contracts: On the expiration day of the futures contracts, after the close of trading hours, the clearing corporation marks all positions of a clearing member to the final settlement price. All long positions are aut\n\n*Source: 12 NISM-Series-VIII Equity Derivatives Certification Examination.pdf (Page 155)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_278_278",
    "question": "Explain Clearing corporation charges an upfront initial margin for al as covered in 12 NISM-Series-VIII Equity Derivatives Certification Examination (Page 160).",
    "answer": "### Clearing corporation charges an upfront initial margin for al\n\n159 • Clearing corporation charges an upfront initial margin for all the open positions of a Clearing Member (CM). It specifies the initial margin requirements for each futures/options contract on a daily basis and also follows Value-At-Risk (VaR) based margining. Clearing member collects initial margin from the trading members (TMs) and their respective clients. • The open positions of the members are settled on an MTM basis for each contract at the end of the day. • Clearing corporation’s online position monitoring system monitors a CM’s open position on a real-time basis. It sets limit for each CM based on his effective deposits and simultaneously generates alert messages whenever a CM reaches certain pre- determined benchmarks of the limit. Clearing corporation monitors the CMs for Initial Margin violation, Exposure margin violation, while TMs are monitored for Initial Margin violation and position limit violation. • A trading terminal helps the CMs to monitor the open positions of\n\n*Source: 12 NISM-Series-VIII Equity Derivatives Certification Examination.pdf (Page 160)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_279_279",
    "question": "Explain This conservative approach to calculating distributable reser as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 151).",
    "answer": "### This conservative approach to calculating distributable reser\n\n151 available as a distributable reserve. This conservative approach to calculating distributable reserves ensures that dividend is paid out of real and realized profits, after providing for all possible losses. The trustees shall decide the quantum of dividend and the record date. With respect to dividends up to monthly frequency the trustees can delegate to the officials of the AMC to declare and fix the record date as well as the quantum of dividend. This would have to be ratified by the trustees in the immediately following Board meeting. The record date is the date used as a cut-off to determine the eligibility to receive the dividend by investors based on the register of unitholders. The NAV will be adjusted at the end of the record date to reflect the payout of the dividend. Within one day of the trustees’ decision, the AMC shall issue a public communication giving the details of the dividend including the record date. The record date shall be five calendar days from the issue o\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 151)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_280_280",
    "question": "Explain Schemes can also calibrate the load when investors offer thei as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 152).",
    "answer": "### Schemes can also calibrate the load when investors offer thei\n\n152 11 – 1 percent on Rs. 11 i.e., Rs. 10.89. Schemes can also calibrate the load when investors offer their units for re-purchase. Investors would be incentivized to hold their units longer, by reducing the load as the unit holding period increased. For instance, load would be 3 percent if the investor were to exit in year 1, 2 percent if the investor were to exit in year 2, and so on. Earlier, schemes had the flexibility to differentiate between different classes of investors within the same scheme, by charging them different levels of load. Further, all the money collected as loads were available for the AMC to bear various selling expenses. There were liberal limits on how much could be charged as loads. However, the current position is that:  SEBI has banned entry loads. So, the Sale Price needs to be the same as NAV (subject to applicable stamp duty, if any, as discussed in the next section).  While charging exit loads, no distinction will be made among unitholders on the basis\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 152)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_281_281",
    "question": "Explain The frequency of disclosures of NAV, Portfolio and Scheme acc as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 153).",
    "answer": "### The frequency of disclosures of NAV, Portfolio and Scheme acc\n\n153  The frequency of disclosures of NAV, Portfolio and Scheme accounts was discussed earlier. 7.6 NAV, Total expense ratio and pricing of units for the Segregated Portfolio63 To ensure fair treatment to all investors in case of a credit event and to deal with liquidity risk, SEBI has permitted creation of segregated portfolio of debt and money market instruments by mutual funds schemes. The key provision with respect to the NAV, TER and pricing of units are:  AMC shall not charge investment and advisory fees on the segregated portfolio. However, TER (excluding the investment and advisory fees) can be charged, on a pro-rata basis only upon recovery of the investments in segregated portfolio.  The Net Asset Value (NAV) of the segregated portfolio shall be declared on a daily basis. Adequate disclosure of the segregated portfolio shall appear in all scheme related documents, in monthly and half-yearly portfolio disclosures and in the annual report of the mutual fund and the scheme. Se\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 153)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_282_282",
    "question": "Explain Chapter 7 as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 154).",
    "answer": "### Chapter 7\n\n154 Chapter 7: Sample Questions 1. As per the fair valuation principles laid out by SEBI, it is mandatory to disclose the valuation policy in . a. Statement of Additional Information b. Statement of Accounts sent to investors periodically c. Fund fact sheet d. The fair valuation principles are not to be put in public 2. Investors have bought 20 crore units of a mutual fund scheme at Rs. 10 each. The scheme has thus mobilized 20 crore units X Rs. 10 per unit i.e., Rs 200 crore. An amount of Rs. 140 crore is invested in equities. The balance amount of Rs 60 crore, mobilized from investors, was placed in bank deposits. Interest and dividend receivable (accrued but yet not received) by the scheme is Rs 8 crore, scheme expenses payable (accrued but not paid yet) is Rs 4 crore. Calculate the scheme’s NAV per unit. a. Rs. 20.40 b. Rs. 10.20 c. Rs. 20.00 d. Rs. 10.00 3. What is the maximum Total Expense Ratio chargeable in case of index funds? a. 90 percent of the daily net assets b. 1.5 perce\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 154)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_283_283",
    "question": "Explain This meant that the capital gains earned till January 31, 201 as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 158).",
    "answer": "### This meant that the capital gains earned till January 31, 201\n\n158 gains”. This meant that the capital gains earned till January 31, 2018 would not be taxable, which means that for all the equity mutual funds that one has invested in, the valuation as on January 31, 2018 becomes the base point. Gains would be calculated for the purpose of tax by taking the higher of the purchase price or the NAV as on January 31, 2018. The grandfathering benefit was offered in order to ensure that the effect of the tax is only on a prospective basis and not retrospective. a. The long-term capital appreciation in the various investments in equity-oriented mutual funds was exempt from tax, as per the prevailing laws until the above change. If the appreciation prior to such an announcement was also subject to tax, it would tantamount to retrospective taxation. b. What this means is that if someone had invested Rs. 1,00,000 in an equity- oriented mutual fund scheme in 2017 (or any such period prior to the grandfathering date of January 31, 2018) and the value of the i\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 158)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_284_284",
    "question": "Explain Tax Regulations for Unit Holders Investment asset STCG LTCG H as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 159).",
    "answer": "### Tax Regulations for Unit Holders Investment asset STCG LTCG H\n\n159 Tax Regulations for Unit Holders Investment asset STCG LTCG Holding period Equity-oriented funds (including hybrid funds with more than 65% in equity) 20% 12.50% LTCG applicable after 12 months. Exemption Rs 1.25 lakh per financial year. Debt-oriented funds (including hybrid funds with more than 65% in debt) Marginal Slab Rate (MSR) Hybrid mutual funds with 35% to 65% in domestic equities MSR 12.50% LTCG applicable after 24 months Other MFs (Fund of Funds, International Funds / FOFs) MSR 12.50% LTCG applicable after 24 months Equity ETFs MSR 12.50% LTCG applicable after 12 months Gold ETFs MSR 12.50% LTCG applicable after 12 months Debt ETFs Marginal Slab Rate (MSR) 8.3 Income Distribution cum Capital Withdrawal Dividend income from mutual funds used to be tax-free in the hands of the investor. Earlier, there was no tax payable at all, irrespective of how much dividend one earned. However, the dividend would be paid to the investor after the deduction of dividend distribution tax f\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 159)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_285_285",
    "question": "Explain What is the change for those who opted for Income distributio as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 160).",
    "answer": "### What is the change for those who opted for Income distributio\n\n160 What is the change for those who opted for Income distribution cum capital withdrawal option in mutual funds? In the new regime, tax on dividend would be a function of the applicable rate of tax based on the total income for the year, and hence the tax rate goes up for those with higher income. This means those who were in higher tax earlier might have paid a lower tax on the dividend income in comparison to their nominal rate of tax. This difference goes away. On the other hand, the investors, who were tax-exempt also had to still bear the impact of the dividend distribution tax in the earlier regime. Now with the changes implemented, the dividend income would be tax-exempt for investors in various tax-exempt categories, for example charitable trusts and individuals in the tax-exempt slab. Let us understand one important difference between dividend distribution tax (old regime) and the tax on dividends in the hands of investors (new regime). The dividend distribution tax was not c\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 160)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_286_286",
    "question": "Explain The concept of risk array represents the extent to which a sp as covered in 12 NISM-Series-VIII Equity Derivatives Certification Examination (Page 161).",
    "answer": "### The concept of risk array represents the extent to which a sp\n\n160 The concept of risk array represents the extent to which a specific derivative instrument will gain or lose value from the present time to a specific point in time in the near future, over a specific set of market conditions. The time is set to one trading day i.e., through the use of SPAN the maximum likely loss, which may reasonably occur over one trading day is being evaluated. Margins The margining system for the equity derivatives segment is as follows: Initial margin Margins are computed by the clearing corporation up to client level with the help of SPAN. Clearing corporation collects the initial margin for all the open positions of a Clearing Member based on the margins computed. Margins are required to be paid up-front on gross basis at individual client level for client positions and on net basis for proprietary positions. A Clearing Member collects initial margin from TM whereas TM collects from his clients. Initial margin requirements are based on 99% value at risk over\n\n*Source: 12 NISM-Series-VIII Equity Derivatives Certification Examination.pdf (Page 161)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_287_287",
    "question": "Explain Capital Market segment as covered in 12 NISM-Series-VIII Equity Derivatives Certification Examination (Page 163).",
    "answer": "### Capital Market segment\n\n162 change in margin rate in Capital Market segment. Clearing members are subject to exposure margins in addition to initial margins. Short Option Minimum Charge The Short Option Minimum Charge was a margin to cover the risk associated with short option positions in extremely deep-out-of-the-money strikes. SEBI has recently done away with the concept of short option minimum charge, vide its circular dated February 24, 2020. Hence this concept is not discussed further. Net Option Value Net Option Value is computed as the difference between the long option positions and the short option positions, valued at the last available closing price of the option contract and is updated intraday at the current market value of the relevant option contracts at the time of generation of risk parameters. The Net Option Value is added to the Liquid Net worth of the clearing member. Thus, mark to market gains and losses are not settled in cash for options positions. Client Margin reporting Clearing corp\n\n*Source: 12 NISM-Series-VIII Equity Derivatives Certification Examination.pdf (Page 163)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_288_288",
    "question": "Explain Peak margin obligation SEBI has introduced significant change as covered in 12 NISM-Series-VIII Equity Derivatives Certification Examination (Page 164).",
    "answer": "### Peak margin obligation SEBI has introduced significant change\n\n163 Peak margin obligation SEBI has introduced significant changes to its framework for upfront collection of margins from clients in Cash and Derivatives segment vide its circular dated July 20, 2020. Till recently, client margin reporting by brokers was on an end-of-day (EOD) basis. As a result, many brokers allowed clients to maintain lower margins on intraday positions. For example, suppose the initial margin and exposure margin required on a client’s EOD derivatives position is Rs.1 lakh. However, it is quite possible that the client had taken several other positions during the day and squared off these positions by EOD. The margin required on these positions could be much higher than the EOD margin of Rs. 1 lakh. Let us say that the broker allowed the client to maintain a margin of just Rs.30,000 throughout the day. This amounts to excessive intraday leverage being allowed to the client. Such leverage can lead to large losses on days of high volatility. To further strengthen risk\n\n*Source: 12 NISM-Series-VIII Equity Derivatives Certification Examination.pdf (Page 164)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_289_289",
    "question": "Explain Corporations would continue to be updated on intra-day and EO as covered in 12 NISM-Series-VIII Equity Derivatives Certification Examination (Page 165).",
    "answer": "### Corporations would continue to be updated on intra-day and EO\n\n164 Corporations would continue to be updated on intra-day and EOD basis, as per existing regulations. For example: Let’s suppose you are trading in banknifty weekly options, and based on the beginning of day margin requirements, you need Rs 10,000 to trade in it. So, you deposit Rs 11,000 in your trading account and execute the trade. But due to market fluctuations and volatility, the margin requirement reached Rs 12,000, but you only had Rs 11,000 cash in your trading account. So, depending upon the time of snapshot (by the clearing corporation) of your position, you would have been charged a short margin penalty as per SEBI earlier peak margin rules. But starting August 1, 2022, this penalty would not be charged, as now the beginning of the day margin (Rs. 10,000 as per above example) requirement will be applicable throughout the day trading session. This can help market participants to calculate their position better by deploying just enough capital to execute their trade and bette\n\n*Source: 12 NISM-Series-VIII Equity Derivatives Certification Examination.pdf (Page 165)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_290_290",
    "question": "Explain Depository Participant for the particular settlement as covered in 12 NISM-Series-VIII Equity Derivatives Certification Examination (Page 166).",
    "answer": "### Depository Participant for the particular settlement\n\n165 account and execute irreversible delivery out instructions through their Depository Participant for the particular settlement. In CDSL, clearing members can transfer the security to their early pay-in account with CDSL for Capital Market segment with Clearing Corporation. Clearing members can provide the details of the clients to whom early pay- in benefit is to be provided through a file upload. In cases where early pay-in of funds is made, such positions shall be exempt from delivery margins. Mechanism for pledge/repledge of client securities In the past, clients would provide a power of attorney to their broker to enable the broker to transfer securities from the client’s demat account to their collateral account for the purpose of meeting the client’s margin obligations. There have been instances when brokers have misused the power of attorney and diverted one client’s securities to meet the margin obligations of another client or that of the broker’s proprietary positions or f\n\n*Source: 12 NISM-Series-VIII Equity Derivatives Certification Examination.pdf (Page 166)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_291_291",
    "question": "Explain CM disaggregated information on collaterals received by the T as covered in 12 NISM-Series-VIII Equity Derivatives Certification Examination (Page 167).",
    "answer": "### CM disaggregated information on collaterals received by the T\n\n166 their CM disaggregated information on collaterals received by the TMs at the client level. Thus, the TM has to report the following to the CM: (a) client collateral received from individual clients, (b) client collateral retained by the TM, and (c) client collateral placed by the TM with the CM. CMs are in turn required to report to the Clearing Corporation disaggregated information on collaterals at the client level of the TMs and proprietary collaterals of the TM. Thus, CMs are required to report the following to the CC: (a) client collateral received by the TM from individual clients, (b) client collateral retained by the TM, (c) client collateral placed by the TM with the CM, (d) client collateral retained by the CM, and (e) client collateral placed by the CM with the CC. This reporting is required on a daily basis. The purpose of the new reporting mechanism is to ensure that the Clearing Corporation has clear visibility of the client-wise collateral at various levels. 7.7 Posi\n\n*Source: 12 NISM-Series-VIII Equity Derivatives Certification Examination.pdf (Page 167)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_292_292",
    "question": "Explain Trading Member-wise Position Limit as covered in 12 NISM-Series-VIII Equity Derivatives Certification Examination (Page 168).",
    "answer": "### Trading Member-wise Position Limit\n\n167 Trading Member-wise Position Limit • Index Futures: The trading member position limits in equity index futures contracts shall be higher of Rs.7500 crores or 15% of the total open interest in the market in equity index futures contracts. This limit would be applicable on open positions in all futures contracts on a particular underlying index. • Index Options: The trading member position limits in equity index option contracts shall be higher of Rs.7500 crores or 15% of the total open interest in the market in equity index option contracts. This limit would be applicable on open positions in all option contracts on a particular underlying index. • Individual Securities: The combined futures and options position limit shall be 20% of the applicable Market Wide Position Limit (MWPL) per Exchange. The Clearing Corporation shall specify the trading member-wise position limits on the last trading day of the month which shall be reckoned for this purpose during the next month. Market-Wid\n\n*Source: 12 NISM-Series-VIII Equity Derivatives Certification Examination.pdf (Page 168)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_293_293",
    "question": "Explain Position limits for index futures as covered in 12 NISM-Series-VIII Equity Derivatives Certification Examination (Page 169).",
    "answer": "### Position limits for index futures\n\n168 Position limits for index futures (measured on gross notional basis): Particulars Position Limit FPI Category I/Mutual Funds/Trading Member (Proprietary)/Clients Higher of 15% of index futures OI or ₹500 Cr FPI Category II (other than individuals, family offices and corporates) Higher of 10% of index futures OI or ₹500 Cr FPI Category II (Individuals, family offices and corporates) Higher of 5% of index futures OI or ₹500 Cr Dynamic and Changing Open Interest (OI) of Position Limits: a. Position Limits are based on total OI of the market at the end of previous day’s trade. b. If OI drops compared to the previous day, market participants can breach the position limits. Stock exchange will provide the facility for the monitoring of FutEq OI till December 05, 2025, post which broking entities are expected to have their own delta computing / monitoring system. You may see the SEBI Circular11 for more details. Intraday monitoring of position limits Particulars Position Limit Intraday Ne\n\n*Source: 12 NISM-Series-VIII Equity Derivatives Certification Examination.pdf (Page 169)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_294_294",
    "question": "Explain Long term capital loss can only be set off against long term as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 162).",
    "answer": "### Long term capital loss can only be set off against long term\n\n162  Long term capital loss can only be set off against long term capital gain.  Unabsorbed capital loss can be carried forward upto 8 years. Several other factors go into taxation or tax exemption. However, there are certain limits to the setting-off in case of mutual funds. This is discussed below. Bonus Stripping Suppose an investor buys units of a scheme at Rs. 30. Thereafter, the scheme declares a 1:1 bonus issue i.e., the investor receives 1 new unit, for every unit that was bought earlier. Logically, the NAV of the scheme will halve, and it is likely that the units would now have a value of Rs. 15. At this stage, if the investor sells the original unit at Rs. 15, a loss of Rs 15 is incurred [Rs 30 (original purchase price for the Units) minus Rs 15 (currently realised)]. However, such capital loss is not available for setting off against capital gains, if the original units were bought within a period of 3 months prior to the record date for the bonus issue and sold off within\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 162)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_295_295",
    "question": "Explain Tax Deducted at Source There is no TDS on re-purchase proceed as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 164).",
    "answer": "### Tax Deducted at Source There is no TDS on re-purchase proceed\n\n164 8.8 Tax Deducted at Source There is no TDS on re-purchase proceeds to resident investors. However, for certain cases of non-resident investments, the same is applicable. The income tax regulations prescribe different rates, depending on the nature of the investor (Indian/ Foreign and Individual/Institutional), nature of investment (equity/debt) and nature of the income (dividend/capital gain). In case of dividends (IDCW) from mutual fund schemes, even for resident Indians, TDS is applicable. The tax is required to be deducted at 10 percent on the dividend amount if it exceeds Rs. 5,000. Further, Government of India has entered into Double Taxation Avoidance Agreements (DTAA) with several countries. These agreements too, specify rates for Withholding Tax. The TDS applicable for non-resident investors is the lower of the rate specified in the income tax regulations or the tax specified in the DTAA of the country where the investor is resident. The investor, however, will need to prov\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 164)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_296_296",
    "question": "Explain AMC can have multiple funds as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 167).",
    "answer": "### AMC can have multiple funds\n\n167 an AMC can have multiple funds/schemes e.g., Sector/Theme, Index or Fund of Funds.  AMC prepares the Scheme Information Document for the NFO. This needs to be approved by the Trustees and the Board of Directors (BoD) of the AMC.  The documents are then filed with SEBI. The observations that SEBI makes on the SID need to be incorporated. After approval by the trustees, the same can be issued in the market.  The AMC decides on a suitable timetable for the issue, keeping in mind the market situation.  The AMC launches its advertising and public relations campaigns to make investors aware of the NFO. These need to comply with SEBI’s advertising code.  The AMC holds events for intermediaries and the press to make them familiar with the scheme, its unique features, benefits for investors, etc.  The Scheme Documents and Application Forms are distributed to market intermediaries, and circulated in the market so that investors can apply in the NFO. Three dates are relevant for the NFO\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 167)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_297_297",
    "question": "Explain Ongoing price for purchase, redemption as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 168).",
    "answer": "### Ongoing price for purchase, redemption\n\n168 Ongoing price for purchase, redemption (sale) /switch outs (to other schemes/plans of the Mutual Fund) by investors is the price at which the investor purchases or receives redemptions/switch-outs. Since there is no entry load as per regulation, sale price of units is same as NAV. Redemption price also is same as NAV, except if there is exit load. 9.3 Investment Plans and Services 9.3.1 Direct and Regular Plans Chapter 6 discussed various fund distribution practices. Investors have a choice of going through the distributors or invest directly through the AMC. Since the distribution services involve charges with respect to the various services provided by the distributor, any investor going direct is assumed to have decided not to avail those services. In such a case, the investor may not bear the cost of such services. Each mutual fund has to offer two plans to the investors, viz., regular plan and direct plan. Both these would have different total expense ratio (TER). The direct p\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 168)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_298_298",
    "question": "Explain When a dividend is paid, the NAV of the units falls to that e as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 169).",
    "answer": "### When a dividend is paid, the NAV of the units falls to that e\n\n169 even declare a dividend daily, subject to the availability of profits. When a dividend is paid, the NAV of the units falls to that extent. The reduced NAV, after a Pay-out of Income Distribution cum capital withdrawal, is called ex- Dividend NAV. After a dividend is announced, and until it is paid out, it is referred to as cum- Dividend NAV. In a Pay-out of Income Distribution cum capital withdrawal option, the investor receives the dividend in his/her bank account. The Pay-out of Income Distribution cum capital withdrawal plan does not change the number of units held by the investor. The dividend received in the hands of the investor will be taxed in the hands of the investor, as per the current tax laws. In addition, the nature of the income, which the mutual fund has to provide a break up for, will determine the head under which this is taxed. In a Re-investment of Income Distribution cum capital withdrawal plan, as in the case of pay- out option, NAV declines to the extent of d\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 169)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_299_299",
    "question": "Explain Table 9 as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 170).",
    "answer": "### Table 9\n\n170 Table 9.1: Implications of different options in mutual funds Parameter Income Distribution cum capital withdrawal (Pay out Option) Income Distribution cum capital withdrawal (Re- investment Option) Growth Option Dividend received in bank account Yes No No Tax on Dividend Yes Yes N.A. Increase in number of units on account of re- investment of dividend No Yes No NAV change NAV declines to the extent of dividend. NAV declines to the extent of dividend. NAV captures the portfolio valuation changes entirely.\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 170)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_300_300",
    "question": "Explain Profitability Ratios Profitability ratios define how profitab as covered in NISM-Series-XV-Research Analyst Workbook - September 2026 (Page 170).",
    "answer": "### Profitability Ratios Profitability ratios define how profitab\n\n170 8.11.1 Profitability Ratios Profitability ratios define how profitable the operations of the company are on per rupee of sales basis. It is evident that if the industry is very competitive and there are pricing pressures on the business, profitability will suffer. However, if the business is unique with significant entry barriers, or if it is an initial entrant in a sunrise industry profitability of the business would be high. A very high level of profitability will not sustain over a long period. With new entrants and competition, revenues and profits will lower down to moderate levels. The profitability of a company can be evaluated at each level of P/L statement. The two main parameters of profitability are EBITDA Margin and Net Profit Margin (NPM) or Profit After Tax margin (PAT margin). Sometimes EBIT Margin, popularly known as Operating Profit Margins is also evaluated. For valuation purposes, which will be discussed in the following chapters, EBIT (1-Tax rate) = NOPAT Margin\n\n*Source: NISM-Series-XV-Research Analyst Workbook - September 2026.pdf (Page 170)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_301_301",
    "question": "Explain Settlement of running account of Client as covered in 12 NISM-Series-VIII Equity Derivatives Certification Examination (Page 171).",
    "answer": "### Settlement of running account of Client\n\n170 7.9 Settlement of running account of Client’s funds lying with the TM: With a view to prevent any misuse of a client’s funds by the broker, SEBI has made it mandatory for brokers to settle the running account of client funds on a monthly or quarterly basis as per the mandate of the client. The TM (Trading Member), after considering the End of the Day (EOD) obligation of funds across all the Exchanges, shall settle the running accounts at the choice of the clients on quarterly and monthly basis, on the dates stipulated by the Stock Exchanges. To ensure uniformity and clarity on dates of such monthly and quarterly settlement of client accounts; Stock exchanges shall, jointly, issue the annual calendar for the settlement of running account (quarterly and monthly) at the beginning of the financial year. For the clients having credit balance, who have not done any transaction in the 30 calendar days since the last transaction lying with member for more than such 30 calendar days, the en\n\n*Source: 12 NISM-Series-VIII Equity Derivatives Certification Examination.pdf (Page 171)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_302_302",
    "question": "Explain Measures adopted by SEBI to strengthen the equity index deriv as covered in 12 NISM-Series-VIII Equity Derivatives Certification Examination (Page 172).",
    "answer": "### Measures adopted by SEBI to strengthen the equity index deriv\n\n171 Measures adopted by SEBI to strengthen the equity index derivatives framework to ensure investor protection and market stability. These measures include following: I. Upfront Collection of Option Premium: Starting February 1, 2025, trading members must collect the entire premium upfront from options buyers to limit undue leverage and mitigate risks. II. Removal of Calendar Spread Benefits on Expiry Day: Effective February 1, 2025, contracts expiring on the same day will no longer receive margin offsets to address basis risks and speculative volatility. III. Intraday Monitoring of Position Limits: From April 1, 2025, exchanges must monitor position limits intraday with at least four random snapshots per day. IV. Revision of Index Derivatives Contract Sizes: From November 20, 2024, the minimum contract size for new index derivatives will be increased to reflect a market value of ₹15–₹20 lakhs. V. Rationalization of Weekly Index Derivatives: Effective November 20, 2024, each exchange \n\n*Source: 12 NISM-Series-VIII Equity Derivatives Certification Examination.pdf (Page 172)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_303_303",
    "question": "Explain Calendar spread positions involving the positions expiring on as covered in 12 NISM-Series-VIII Equity Derivatives Certification Examination (Page 173).",
    "answer": "### Calendar spread positions involving the positions expiring on\n\n172 Calendar spread positions involving the positions expiring on 30th (next month) and 31st (far month) shall continue to receive calendar spread treatment on 29th (current month expiry). 7.11 Cyber Security & Cyber Resilience framework (CSCRF) for Stock Brokers / Depository Participants Rapid technological developments in securities market highlighted the need for maintaining a robust cyber security and cyber resilience framework to protect the integrity of data and guard against breaches of privacy. Since stock brokers and depository participants perform significant functions in providing services to holders of securities, these entities should have robust cyber security and cyber resilience framework. This shall provide for essential facilities and perform systemically critical functions relating to securities market. Cyber security framework includes measures, tools and processes that are intended to prevent cyber‐attacks and improve cyber resilience. SEBI has recently notified a \n\n*Source: 12 NISM-Series-VIII Equity Derivatives Certification Examination.pdf (Page 173)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_304_304",
    "question": "Explain Sample questions 1 as covered in 12 NISM-Series-VIII Equity Derivatives Certification Examination (Page 174).",
    "answer": "### Sample questions 1\n\n173 Sample questions 1. Trader A wants to sell 20 contracts of August series at Rs 4500 and Trader B wants to sell 17 contracts of September series at Rs 4550. Lot size is 50 for both these contracts. The Initial Margin is fixed at 6%. How much Initial Margin is required to be collected from both these investors (sum of initial margins of A and B) by the broker? (a) 2,70,000 (b) 5,02,050 (c) 2,32,050 (d) 4,10,000 2. A member has two clients C1 and C2. C1 has purchased 800 contracts and C2 has sold 900 contracts in August XYZ futures series. What is the outstanding liability (open position) of the member towards Clearing Corporation in number of contracts? (a) 800 (b) 1700 (c) 900 (d) 100 3. Clients' positions cannot be netted off against each other while calculating initial margin on the derivatives segment. (a) True (b) False 4. Mark-to-market margins are collected ___________. (a) On a weekly basis (b) Every 2 days (c) Every 3 days (d) On a daily basis 5. Value-at-risk measures _____\n\n*Source: 12 NISM-Series-VIII Equity Derivatives Certification Examination.pdf (Page 174)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_305_305",
    "question": "Explain CHAPTER 8 as covered in 12 NISM-Series-VIII Equity Derivatives Certification Examination (Page 175).",
    "answer": "### CHAPTER 8\n\n174 CHAPTER 8: LEGAL AND REGULATORY ENVIRONMENT The trading of derivatives is governed by the provisions contained in the Securities Contracts (Regulation) Act, 1956; the Securities Exchange Board of India Act, 1992; the rules and regulations framed there under and other rules and bye–laws of stock exchanges. 8.1 Securities Contracts (Regulation) Act, 1956 The Act aims to prevent undesirable transactions in securities. It governs the trading of securities in India. The term “securities” has been defined in the Section 2(h) of SCRA. The term ‘Securities’ include: • Shares, scrips, stocks, bonds, debentures, debenture stock or other marketable securities of a like nature in or of any incorporated company or other body corporate • Derivatives • Units or any other instrument issued by any collective investment scheme to the investors in such schemes • Security receipt as defined in clause (zg) of section 2 of the Securitisation and Reconstruction of Financial Assets and Enforcement of Secu\n\n*Source: 12 NISM-Series-VIII Equity Derivatives Certification Examination.pdf (Page 175)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_306_306",
    "question": "Explain Such other instruments as may be declared by the Central Gove as covered in 12 NISM-Series-VIII Equity Derivatives Certification Examination (Page 176).",
    "answer": "### Such other instruments as may be declared by the Central Gove\n\n175 • Such other instruments as may be declared by the Central Government to be securities (including onshore rupee bonds issued by multilateral institutions like the Asian Development Bank and the International Finance Corporation) • Rights or interests in securities According to the act “Derivatives” is defined as: • A security derived from a debt instrument, share, loan whether secured or unsecured, risk instrument or contract for differences or any other form of security. • A contract which derives its value from the prices, or index of prices, of underlying securities. • Commodity derivatives, and • Such other instruments as may be declared by the Central Government to be derivatives. • Section 18A provides that notwithstanding anything contained in any other law for the time being in force, contracts in derivative shall be legal and valid if such contracts are: o Traded on a recognized stock exchange o Settled on the clearing house of the recognized stock exchange, in accordance \n\n*Source: 12 NISM-Series-VIII Equity Derivatives Certification Examination.pdf (Page 176)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_307_307",
    "question": "Explain Regulations in Trading A committee under the chairmanship of as covered in 12 NISM-Series-VIII Equity Derivatives Certification Examination (Page 177).",
    "answer": "### Regulations in Trading A committee under the chairmanship of\n\n176 8.3 Regulations in Trading A committee under the chairmanship of Dr. L. C. Gupta was set by SEBI to develop the appropriate regulatory framework for derivatives trading in India. On May 11, 1998, SEBI accepted the recommendations of the committee and approved the phased introduction of derivatives trading in India beginning with stock index futures. The provisions in the SCRA and the regulatory framework developed there under govern trading in securities. The amendment of the SCRA to include derivatives within the ambit of ‘securities’ made trading in derivatives possible within the framework of that Act. • Any Exchange fulfilling the eligibility criteria as prescribed in the L.C. Gupta committee report can apply to SEBI for grant of recognition under Section 4 of the SCRA, 1956 to start trading derivatives. The derivatives exchange/segment should have a separate governing council and representation of trading/clearing members shall be limited to maximum of 40% of the total members\n\n*Source: 12 NISM-Series-VIII Equity Derivatives Certification Examination.pdf (Page 177)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_308_308",
    "question": "Explain The minimum contract value shall not be less than Rs 5,00,000 as covered in 12 NISM-Series-VIII Equity Derivatives Certification Examination (Page 178).",
    "answer": "### The minimum contract value shall not be less than Rs 5,00,000\n\n177 o 30% marketable securities • The minimum contract value shall not be less than Rs 5,00,000 and this subject to change as per SEBI and Exchange rules. Effective Nov 20, 2024, SEBI has prescribed minimum contract value in the range of Rs. 15 to 20 lakhs, Exchanges have to submit details of the futures contract they propose to introduce. • The initial margin requirement, exposure limits linked to capital adequacy and margin demands related to the risk of loss on the position will be prescribed by SEBI/ Exchange from time to time. • The L. C. Gupta committee report requires strict enforcement of “Know your customer” rule and requires that every client shall be registered with the derivatives broker. The members of the derivatives segment are also required to make their clients aware of the risks involved in derivatives trading by issuing to the client the Risk Disclosure Document and obtain a copy of the same duly signed by the client. • The trading members are required to have qualif\n\n*Source: 12 NISM-Series-VIII Equity Derivatives Certification Examination.pdf (Page 178)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_309_309",
    "question": "Explain The purpose of inspection of stockbrokers as covered in 12 NISM-Series-VIII Equity Derivatives Certification Examination (Page 179).",
    "answer": "### The purpose of inspection of stockbrokers\n\n178 The purpose of inspection of stockbrokers’ records under the SEBI (Stock Broker) Regulations, 2026 is to ensure that the books of accounts and other books are being maintained in the manner required. The recognition to a stock exchange under the Securities Contract (Regulation) Act 1956 can be granted by the Central Government. It provides for direct and indirect control of virtually all aspects of securities trading and the running of Stock Exchanges and aims to preventing undesirable transactions in securities. It gives the Central Government the regulatory jurisdiction over: (a) Stock Exchanges through a process of recognition and continued supervision (b) Contracts in securities, and (c) Listing of securities on Stock Exchanges A penalty or suspension of registration of a stock broker under the SEBI (Stock Broker) Regulations, 2026 can be ordered if: • The stock broker violates the provisions of the Act • The stock broker does not follow the code of conduct • The stock broker f\n\n*Source: 12 NISM-Series-VIII Equity Derivatives Certification Examination.pdf (Page 179)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_310_310",
    "question": "Explain CHAPTER 8 as covered in NISM Series-X-B_Investment Adviser Level 2 (Page 174).",
    "answer": "### CHAPTER 8\n\n173 CHAPTER 8: CAPITAL GAINS 8.1 Basic Concepts Any income arising from transfer of a capital asset is chargeable to tax under the head ‘capital gains’. The important constituents under this head are – capital asset, transfer, sale consideration, cost of acquisition and the date of purchase and transfer. 8.2 Capital asset Meaning of Capital Asset As per Section 2(14) of the Income Tax Act, capital asset means: a. Property of any kind, held by an assessee, whether or not connected with his business or profession; b. Any securities held by a Foreign Institutional Investor (FII) which has invested in such securities in accordance with the SEBI Regulations.27 c. d. Any securities held by a Category I or Category II Alternative Investment Fund which has invested in such securities in accordance with the SEBI Regulations. Any unit linked insurance policy (ULIP) to which exemption under section 10(10D) does not apply on account of the applicability of the fourth and fifth proviso thereof here\n\n*Source: NISM Series-X-B_Investment Adviser Level 2.pdf (Page 174)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_311_311",
    "question": "Explain Illustration 9 as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 171).",
    "answer": "### Illustration 9\n\n171 Illustration 9.1: Investment options for different investors Investor A, Investor B and Investor C invest in 100 units of a mutual fund scheme at a NAV of Rs.10 in the growth, Income Distribution cum capital withdrawal payout and Income Distribution cum capital withdrawal reinvestment option respectively. The NAV appreciates to Rs.12 and the mutual fund declares a dividend of 10 percent. a. What is the dividend amount that the investors are entitled to receive? The dividend amount is 10 percent of the face value of Rs.10, Re.1 per unit. b. Which of the investors in the scheme are entitled to receive the dividend? Investors in the Income Distribution cum capital withdrawal (payout) and Income Distribution cum capital withdrawal (reinvestment) option, i.e., investor B and Investor C are entitled to receive the dividend. c. How will the dividend be received by B and C? B will be paid out the dividend of Rs.100 (i.e., Re 1 X 100 units) while the dividend amount of Rs.100 due to C will \n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 171)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_312_312",
    "question": "Explain Allotment of Units to the Investor NFO as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 172).",
    "answer": "### Allotment of Units to the Investor NFO\n\n172 9.4 Allotment of Units to the Investor NFO: Since entry load is banned, units in an NFO are sold at the face value i.e., Rs. 10. Therefore, the investment amount divided by Rs. 10 would give the number of units the investor has bought. Subject to the receipt of the specified minimum subscription amount for the scheme, full allotment is made to all valid applications received during the New Fund Offer. The Trustee reserves the right, at their discretion without assigning any reason thereof, to reject any application. Allotment is completed within 5 business days after the closure of the New Fund Offer. In case of applicant who have quoted their demat account, the units are credited within 2 working days to the demat account as per the depository account details as stated by the applicant in the application form. Allotment of units and despatch of allotment advice to FPIs (Foreign Portfolio Investors) is subject to RBI approval if required. Investors who have applied in non-depositor\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 172)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_313_313",
    "question": "Explain Scheme held in the dematerialised form are fully and freely t as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 173).",
    "answer": "### Scheme held in the dematerialised form are fully and freely t\n\n173 Scheme held in the dematerialised form are fully and freely transferable.67 If application is rejected, full amount will be refunded within 5 business days from the date of closure of NFO. If refunded later than 5 business days, interest @ 15 percent p.a. for delay period will be paid and charged to the AMC. Minimum investment threshold for investment strategies launched under Specialized Investment Funds (SIF) would be Rs. 10 lakhs. This should be the aggregate investment by an investor across all investment strategies offered by the SIF, at the PAN level. Investments made in other mutual fund schemes would not be counted for this minimum threshold. 9.5 Account statements for investments Monthly Statement of Account Mutual funds issue the Statement of Account every month if there is a transaction during the month. It shows for each transaction (sale/re-purchase), the value of the transaction, the relevant NAV and the number of units transacted. Besides, it also provides the closin\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 173)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_314_314",
    "question": "Explain In respect of investors in whose folios no transaction has ta as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 174).",
    "answer": "### In respect of investors in whose folios no transaction has ta\n\n174 ii. In respect of investors in whose folios no transaction has taken place during the preceding six-month period ending in September or March, a consolidated account statement shall be issued on half yearly basis as per the timeline specified by the Board from time to time iii. The asset management company shall identify common investor across mutual funds by their permanent account number for the purposes of issuing consolidated account statement. Explanation: - As per Mutual Fund Regulations, the word ‘transaction’ includes purchase, redemption, switch, dividend payout, dividend reinvestment, systematic investment plan, systematic withdrawal plan, systematic transfer plan and bonus transactions. 9.6 Mutual Fund Investors Eligibility to Invest The following categories of people/entities are eligible to purchase units of most schemes of mutual funds: Individual Investors They invest for their personal benefit or the benefit of their family. Following are the types of individual inv\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 174)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_315_315",
    "question": "Explain US, Canada, New Zealand etc as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 175).",
    "answer": "### US, Canada, New Zealand etc\n\n175 US, Canada, New Zealand etc. Since India did not permit dual citizenship earlier, they needed to give up their Indian citizenship. However, their status as erstwhile Indians, entitles them to invest in mutual fund schemes on full repatriation or non- repatriation basis. As part of the documentation, they need to provide their PIO (Person of Indian Origin) Card/OCI (Overseas Citizenship of India) Card. NRI/PIO residents abroad have the facility of investing on a repatriable basis i.e., when they sell their investments, the sale proceeds can be transferred abroad. Alternatively, they can invest on a non-repatriable basis, in which case the proceeds from the sale of those investments cannot be remitted abroad.  Foreign investors: They can invest in equity schemes of MFs registered with SEBI after completing the KYC process. Foreign nationals can invest in Indian mutual funds as Qualified Foreign Investors (QFIs). The QFI is sub-category of Foreign Portfolio Investor and refers to any\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 175)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_316_316",
    "question": "Explain Mutual Funds can invest through two routes as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 176).",
    "answer": "### Mutual Funds can invest through two routes\n\n176 schemes of Mutual Funds can invest through two routes:  Direct route - Holding MF units in demat account through a SEBI registered depository participant (DP).  Indirect route- Holding MF units via Unit Confirmation Receipt (UCR) Sources of Information on Eligibility to invest The individual investors eligible to invest as detailed above can invest in any mutual fund scheme unless the mutual fund comes out with a specific scheme, or a plan within a scheme, that is not intended for any category of investors. The non-individual investors eligible to invest as detailed above can invest in any mutual fund scheme. However, in some schemes, only specific classes of non-individual investors are permitted. For instance, some Gilt schemes have specific plans, which are open only for Provident Funds, Superannuation and Gratuity Funds, Pension Funds, Religious and Charitable Trusts and Private Trusts. Therefore, it is a good practice to check the ‘Who can Invest?’ section of the Scheme Info\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 176)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_317_317",
    "question": "Explain FATCA and CRS Details For applicants, including guardians, wh as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 178).",
    "answer": "### FATCA and CRS Details For applicants, including guardians, wh\n\n178 FATCA and CRS Details For applicants, including guardians, whose country of birth/citizenship/nationality/tax residency is other than India, the application requires additional information under Foreign Account Tax Compliance Act (FATCA) and Common Reporting Standards (CRS). The information that is required is:  Place/City of Birth, Country of Birth, Country of Citizenship/Nationality  Is the investor’s Tax Residency/Country of Birth/Citizenship/Nationality other than India (Yes or No)?  If yes, indicate all countries in which the investor is resident for tax purpose and the associated Tax ID number (Details of Country of Tax Residency and Tax Payer Reference ID). Bank Account Details It is mandatory for investors to provide the bank details of the sole/first holder of the folio in the application form. This includes the name of the bank where the account is held, the branch and the city, the account number, type of account (current, savings, NRO, NRE, FCNR and others), MICR cod\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 178)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_318_318",
    "question": "Explain Nomination The applicant can make a nomination71 in favour of as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 180).",
    "answer": "### Nomination The applicant can make a nomination71 in favour of\n\n180 Nomination The applicant can make a nomination71 in favour of number of nominees and in the manner as specified by SEBI. The nomination can be made at the time of application or subsequently at any time. A folio held by a single holder should have a nomination made in the application. Mutual Funds may require the applicant to provide a separate declaration of the intention not to nominate or consider not providing the nomination details as consent to proceed with the application without a nomination. As per new SEBI rules, investors subscribing to mutual fund units on or after September 30, 2023 will have the choice of either provide nomination or opt out of nomination by providing a signed declaration.72 In a further simplification of processes, the provisions related to compulsory appoint a nominee or to give a declaration would be optional for the mutual fund folios having joint holding pattern. Minimum Investment The Scheme Information Document (SID) and Key Information Memoran\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 180)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_319_319",
    "question": "Explain If issued to the public, then it must be listed in a stock ex as covered in NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026 (Page 177).",
    "answer": "### If issued to the public, then it must be listed in a stock ex\n\n177 issue protocol of SEBI. If issued to the public, then it must be listed in a stock exchange for liquidity purposes. Privately placed debt may or may not be listed in a stock exchange. Debenture Trustee In India, the terms ‘debenture’ and ‘corporate bond’ are used interchangeably and both are identified as the same in the Companies Act. Like a bond, a debenture is also a debt instrument issued by a company to repay the borrowed sum at a specified date along with payment of interest. A Debenture Trustee (DT) is registered with SEBI. A DT holds the secured property on behalf of the debt issuer and for the benefit of debenture holders who though the beneficiaries, have no access to the mortgaged property. Scheduled banks carrying on commercial activity, insurance companies, public financial institutions or corporate bodies can act as DTs. DTs have the responsibility to protect the interest of the debenture holders as they have to ensure that the property charged is available and suffic\n\n*Source: NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026.pdf (Page 177)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_320_320",
    "question": "Explain Foreign Institutional Investor registered with SEBI as covered in NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026 (Page 178).",
    "answer": "### Foreign Institutional Investor registered with SEBI\n\n178 *Foreign Institutional Investor registered with SEBI *Venture Capital Funds registered with SEBI *Foreign Venture Capital Investors registered with SEBI Retail Individual Investors “Retail Individual Investor” refers to investors who bid/apply for securities for ₹2 lakh or less. Designated stock exchange “Designated stock exchange” means a stock exchange with nationwide trading terminals on which debt securities are listed. 9.10.2 Corporate debt Instruments Company deposits These are time deposits issued by companies for a specific time period which is usually 1, 2 and 3 years. Since they are issued by companies they are known as company deposits. There is a fixed rate of interest that is paid on these deposits, which is usually higher than the bank fixed deposit rate depending on the financial position of the company. Investors need to look at the company and its financial situation before making a decision about investing in these deposits. Deposits are not securities as per the \n\n*Source: NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026.pdf (Page 178)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_321_321",
    "question": "Explain Keeping a consistent record of margins at client level as covered in 12 NISM-Series-VIII Equity Derivatives Certification Examination (Page 181).",
    "answer": "### Keeping a consistent record of margins at client level\n\n180 • Keeping a consistent record of margins at client level • Ensuring that client margins are not appropriated against brokers’ dues The Clearing Corporation can transfer client positions from one broker member to another broker member in the event of a default by the first broker member. Some of the reports / information which a derivatives segment of a Stock Exchange has to provide to SEBI are: • Occasions when the 99% Value at Risk limit has been violated • Defaults by broker-members • Daily market activity report • Daily market report Main objectives of Trade Guarantee Fund (TGF): • To guarantee settlement of bonafide transactions of the members of the exchange. • To inculcate confidence in the minds of market participants. • To protect the interest of the investors in securities. All active members of the Exchange are required to make initial contribution towards Trade Guarantee Fund of the Exchange. 8.5 Eligibility criteria for membership on derivatives segment The eligibility \n\n*Source: 12 NISM-Series-VIII Equity Derivatives Certification Examination.pdf (Page 181)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_322_322",
    "question": "Explain Standard Operating Procedure in the case of default by TM or as covered in 12 NISM-Series-VIII Equity Derivatives Certification Examination (Page 182).",
    "answer": "### Standard Operating Procedure in the case of default by TM or\n\n181 8.6 Standard Operating Procedure in the case of default by TM or CM SEBI has laid down the actions to be taken by stock exchanges, clearing corporations and depositories whenever they see any warning signals of a possible default by a TM or CM. On receiving any such warning signals, the exchanges, clearing corporations and depositories are required to act in the manner laid down in the Standard Operating Procedure (SOP), to protect the interests of the non-defaulting clients of the TM. The Clearing Member of the TM is also required to take the necessary actions laid down in the SOP. As an interim measure, the stock exchanges and clearing corporations are required to settle the credit balances of small investors (those with balances less than Rs.25 lakh) using the unencumbered deposits available with them. Investors with credit balances exceeding Rs.25 lakh are to be paid on a pro-rata basis from the remaining funds. 8.7 Standard Operating Procedure (SOP) for handling stock exchange\n\n*Source: 12 NISM-Series-VIII Equity Derivatives Certification Examination.pdf (Page 182)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_323_323",
    "question": "Explain Sample questions 1 as covered in 12 NISM-Series-VIII Equity Derivatives Certification Examination (Page 184).",
    "answer": "### Sample questions 1\n\n183 Sample questions 1. On the Governing Council of the Clearing Corporation of the derivatives segment, broker-members are allowed. (a) True (b) False 2. The main objective of Trade Guarantee Fund (TGF) at the exchanges is _________________. (a) To guarantee settlement of bonafide transactions of the members of the exchange (b) To inculcate confidence in the minds of market participants (c) To protect the interest of the investors in securities (d) All of the above 3. A penalty or suspension of registration of a stock broker from derivatives exchange/segment under the SEBI (Stock Broker) Regulations, 2026 can take place if _______________. (a) The stock broker fails to pay fees (b) The stock broker violates the conditions of registration (c) The stock broker is suspended by the stock exchange (d) In any of the above situations 4. A defaulting member's clients’ positions could be transferred to ____________ by the Clearing Corporation. (a) Another solvent member (b) The Exchange (c) A \n\n*Source: 12 NISM-Series-VIII Equity Derivatives Certification Examination.pdf (Page 184)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_324_324",
    "question": "Explain Accounting at the inception of the contract as covered in 12 NISM-Series-VIII Equity Derivatives Certification Examination (Page 186).",
    "answer": "### Accounting at the inception of the contract\n\n185 Accounting at the inception of the contract (Accounting for Initial Margin) • Every client is required to pay to the Trading Member/ Clearing Member, initial margin determined by the Clearing Corporation as per the bye-laws/ regulations of the Exchange for entering into equity index/stock futures contracts. • Such initial margin paid/ payable should be debited to \"Initial Margin - Equity Index/Equity stock Futures Account\". Additional margins, if any, should also be accounted for in the same manner. • It may be mentioned that at the time when the contract is entered into for purchase/ sale of equity index futures, no entry is passed for recording the contract because no payment is made at that time except for the initial margin. • At the balance sheet date, the balance in the \"Initial Margin - Equity Index/ Equity Stock Futures Account' should be shown separately under the head 'Currency Assets'. • Where any amount has been paid in excess of the initial/ additional margin, the exce\n\n*Source: 12 NISM-Series-VIII Equity Derivatives Certification Examination.pdf (Page 186)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_325_325",
    "question": "Explain To Bank a as covered in 12 NISM-Series-VIII Equity Derivatives Certification Examination (Page 187).",
    "answer": "### To Bank a\n\n186 To Bank a/c Rs 50,000 (Being initial margin paid on Equity Futures Contracts) 2. On March 6, 2023 Initial Margin – Equity Futures a/c. Dr Rs 5,000 To Bank a/c Rs 5,000 (Being additional margin paid to the Exchange) 3. On March 7, 2023 Bank a/c. Dr Rs 10,000 To Initial Margin – Equity Futures a/c. Rs 10,000 (Being margin refunded by the Exchange) 4. On March 8, 2023 Initial Margin – Equity Futures a/c. Dr Rs 2,000 To Bank a/c Rs 2,000 (Being further margin paid to the Exchange) Accounting at the time of daily settlement - payment/receipt of MTM margin • Payments made or received on account of Daily Settlement by the Client would be debited or credited to an account titled as \"Mark-to-Market Margin - Equity Index/ Equity Stock Futures Account\". • Mark-to-Market Margin a/c can be maintained Index/ stock-wise so as to facilitate calculation of provision for loss. • Such payment/receipt can be through a bank account or through a deposit kept with clearing member (and debited to an appro\n\n*Source: 12 NISM-Series-VIII Equity Derivatives Certification Examination.pdf (Page 187)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_326_326",
    "question": "Explain Accounting for open interests as on the balance sheet date as covered in 12 NISM-Series-VIII Equity Derivatives Certification Examination (Page 188).",
    "answer": "### Accounting for open interests as on the balance sheet date\n\n187 Accounting for open interests as on the balance sheet date • Debit/Credit balance in the \"Mark-to-Market Margin - Equity Index/Equity Stock Future Account” the net amount paid / received on the basis of movement in the prices of index futures till the balance sheet date. • Keeping in view \"prudence\" principle, provisions should be created by a debit to the profit and loss account for anticipated loss equivalent to the debit balance in the \"Mark-to-Market Margin Account\". • Net amount received (represented by credit balance in the \"Mark-to-Market Margin Account\") being anticipated profit should be ignored and no credit for the same should be taken in the profit and loss account. • The debit balance in the said \"Mark-to-Market Margin Account\", i.e., net payment made to the broker, should be shown under the head \"Current Assets, Loans and Advances\" in the balance sheet and the provision created there-against should be shown as a deduction there from. • On the other hand, the credit ba\n\n*Source: 12 NISM-Series-VIII Equity Derivatives Certification Examination.pdf (Page 188)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_327_327",
    "question": "Explain The profit as covered in 12 NISM-Series-VIII Equity Derivatives Certification Examination (Page 189).",
    "answer": "### The profit\n\n188 • The profit/ loss, so computed, should be recognised in the profit and loss account by corresponding debit/ credit to \"Mark-to-Market Margin Account\". • Same accounting treatment should be made when a contract is squared-up by entering into a reverse contract. • If more than one contract in respect of the relevant series of Equity Index/ Equity Stock futures contract to which the squared-up contract pertains is outstanding at the time of the squaring up of the contract, the contract price of the contract so squared- up should be determined using weighted average method for calculating profit/ loss on squaring-up. • On the settlement of an Equity Index/ Equity Stock futures contract, the initial margin paid in respect of the contract is released which should be credited to Initial Margin Account\", and a corresponding debit should be given to the bank account or the deposit account. If profit on Settlement /Squaring off M to M Margin a/c Dr To P & L a/c If Loss on Settlement/Squarin\n\n*Source: 12 NISM-Series-VIII Equity Derivatives Certification Examination.pdf (Page 189)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_328_328",
    "question": "Explain The number of futures contract not settled as covered in 12 NISM-Series-VIII Equity Derivatives Certification Examination (Page 190).",
    "answer": "### The number of futures contract not settled\n\n189 • The number of futures contract not settled (open interests), number of contracts, number of units pertaining to those contracts as of the balance sheet date should be disclosed separately for Long and Short Positions, in respect of each of equity index/ futures i.e. index/ stock wise Accounting for Equity Index Options in case of cash settled options Accounting at the inception of the contract • The seller/ writer of the option is required to pay initial margin for entering into the option contract. It should be debited to an appropriate account, say, \"Equity Index/ Stock Option Margin Account\". In the balance sheet, such account should be shown separately under the head \"Current Assets\". • The buyer/ holder of the option is required to pay the premium. In the books of the buyer/ holder, such premium should be debited to an appropriate account, say, \"Equity Index/ Stock Option Premium Account\". In the books of the seller/ writer such premium received should be credited to an appr\n\n*Source: 12 NISM-Series-VIII Equity Derivatives Certification Examination.pdf (Page 190)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_329_329",
    "question": "Explain Transfer of following securities by a non-resident to another as covered in NISM Series-X-B_Investment Adviser Level 2 (Page 182).",
    "answer": "### Transfer of following securities by a non-resident to another\n\n181 Transfer of following securities by a non-resident to another non-resident is not charged to capital gains: i. Transfer of bonds or GDRs of an Indian company or public sector company as referred under Section 115AC by a non-resident to another non- resident outside India; ii. Transfer of Rupee Denominated Bond of an Indian company by one non- resident to another non-resident outside India; iii. Transfer of bonds, GDR, Rupee Denominated Bond, derivatives, foreign currency-denominated bond, unit of a Mutual Fund, unit of a business trust, foreign currency-denominated equity shares of a company, unit of Alternative Investment Fund or Bullion Depository Receipt with underlying bullion by a non-resident on a recognised stock exchange located in any International Financial Services Centre provided the consideration is paid or payable in foreign currency; or iv. Transfer of Government Security, carrying periodic payment of interest, outside India through an intermediary dealing in settlem\n\n*Source: NISM Series-X-B_Investment Adviser Level 2.pdf (Page 182)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_330_330",
    "question": "Explain The CBDT has clarified that any lending of scrips or security as covered in NISM Series-X-B_Investment Adviser Level 2 (Page 183).",
    "answer": "### The CBDT has clarified that any lending of scrips or security\n\n182 the specified period along with interest. The CBDT has clarified that any lending of scrips or security is not treated as transfer even if lender does not receive back same distinctive numbers of scrip or security certificate.29 Hence, such transaction shall not be subject to capital gains tax. (viii) Rollover of fixed maturity plans Fixed Maturity Plans (FMP) are closed ended funds having a fixed maturity date wherein the duration of investment is decided upfront. The funds collected by FMPs are invested by the Asset Management Companies (AMCs) in securities having similar maturity period. To enable the FMPs to qualify as a long-term capital asset, some AMCs administering mutual funds offer extension of the duration of the FMPs to a date beyond 24 months from the date of the original investment by providing to the investor an option of roll-over of FMPs. The CBDT has clarified that the rollover of FMPs in accordance with the SEBI regulation will not amount to transfer as the schem\n\n*Source: NISM Series-X-B_Investment Adviser Level 2.pdf (Page 183)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_331_331",
    "question": "Explain Vault Manager means any person who stores and safe-keeps gold as covered in NISM Series-X-B_Investment Adviser Level 2 (Page 184).",
    "answer": "### Vault Manager means any person who stores and safe-keeps gold\n\n183 Vault Manager means any person who stores and safe-keeps gold deposited by the depositor, for the purpose of trading in EGR and providing services incidental thereto.33 8.5 Computation of Capital Gains from Transfers Any profit or gain arising from transfer of a capital asset is taxable on accrual basis during the previous year in which such transfer takes place. The mechanism for computation of capital gain from transfer of a short-term capital asset is different from the one applicable in case of long-term capital asset. In case of a long-term capital asset the indexation benefit is no longer available except as a parallel calculation to determine capital gains tax liability in respect of long-term capital gains arising from sale of land and building bought before July 23, 2024. 1. In case of short-term capital gains Particulars Rs. Full value of consideration Less: a) Expenditure incurred wholly and exclusively in connection with transfer b) Cost of acquisition c) Cost of improv\n\n*Source: NISM Series-X-B_Investment Adviser Level 2.pdf (Page 184)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_332_332",
    "question": "Explain The transaction slip needs to be filled out to affect the re- as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 182).",
    "answer": "### The transaction slip needs to be filled out to affect the re-\n\n182 The transaction slip needs to be filled out to affect the re-purchase. The folio number, names of the unit holders and the scheme, plan and option from which the redemption is requested should be clearly mentioned. The request should be signed according to the mode of holding of the folio. Investor has the option to decide on the repurchase amount (which is generally the case) or number of units offered for re-purchase. The re-purchase price is the applicable NAV (which is discussed later in this unit under ‘Cut-off Time’) less Exit Load if any. If the investor has specified the re-purchase amount, then that amount divided by the re- purchase price would be the number of units that will be reduced from his folio. If the investor has specified the number of re-purchase units, then those many units will be reduced from his folio; payment would be made equivalent to the number of units re- purchased, multiplied by the re-purchase price. Units will be redeemed on a First-in-First-Out (\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 182)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_333_333",
    "question": "Explain The subscription frequency and redemption frequency must be t as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 183).",
    "answer": "### The subscription frequency and redemption frequency must be t\n\n183 The subscription frequency and redemption frequency must be the same for all mutual fund schemes, except for the Specialized Investment Funds (SIFs), wherein the same could be distinct from each other. For example, an investment strategy under SIF may permit daily subscriptions (purchases), while offering weekly redemptions (repurchases). 9.8.1 Payment Mechanism for mutual fund purchases Payments for mutual fund purchases need to be made through the banking channel modes that have been approved by the regulators. The acceptable modes of payments are through online transactions or different payment mechanisms such as cheque, demand draft and cash ( ( subject to conditions) etc. Online Transactions Investors can conduct their mutual fund transactions online. The investor is required to fill in the requisite details in an application form. Based on this, the investor is allotted a user name and password (Personal Identification Number – PIN). The investor to make additional purchases \n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 183)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_334_334",
    "question": "Explain Foreign Inward Remittance Certificate as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 188).",
    "answer": "### Foreign Inward Remittance Certificate\n\n188 account debit certificate from the bank issuing the draft confirming the debit and/or Foreign Inward Remittance Certificate (FIRC) by the investor’s banker shall also be enclosed to certify the source of funds as remitted from abroad. The payment instrument would need to be local i.e., cheque should be drawn on a local bank account. If it is drawn on an out-station bank account, then the bank should offer the facility of ‘at par’ payment in the location where the application form and cheque are submitted. If such an ‘at par’ facility is available, ‘payable at par at…… (list of locations / all over India)’ would be clearly mentioned on the face or back of the cheque. Cheques accompanying the investment application are to be signed by the investor and drawn on an account in which the first holder is an account holder. Similarly, DD should clearly mention the place of payment as the location where the application form/transaction slip and payment instrument are being submitted. The pa\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 188)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_335_335",
    "question": "Explain Cash Payments Mutual funds usually do not accept cash as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 189).",
    "answer": "### Cash Payments Mutual funds usually do not accept cash\n\n189 Cash Payments Mutual funds usually do not accept cash. Small investors, who may not be taxpayers and may not have PAN/bank accounts, such as farmers, small traders/businessmen/workers are allowed cash transactions for the purchase of units in mutual funds to the extent of Rs. 50,000/-per investor, per mutual fund, per financial year. This is subject to compliance with the Prevention of Money Laundering Act, 2002 and SEBI Circulars on Anti Money Laundering (AML) and other applicable AML rules, regulations and guidelines. This facility is available only for resident individuals, sole proprietorships and minors investing through their guardians. They must be compliant with the KYC norms, whether or not they have a PAN. The application must be submitted in physical mode to avail of this payment option. A prescribed deposit slip for making cash investments available at the Investor Service Centre (ISC) has to be used to give details of the scheme in which the investment is being made an\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 189)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_336_336",
    "question": "Explain Underlying concepts in derivatives Zero Sum Game In a futures as covered in NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026 (Page 186).",
    "answer": "### Underlying concepts in derivatives Zero Sum Game In a futures\n\n186 10.2 Underlying concepts in derivatives Zero Sum Game In a futures contract, the counterparties who enter into the contract have opposing views and needs. The seller of gold futures thinks prices will fall, and benefits if the price falls below the price at which she entered into the futures contract. The buyer of gold futures thinks prices will rise, and benefits if the price rises beyond the price at which she has agreed to buy gold in the future. On maturity the market price of the underlying would be same for both the futures contracts, leading to profits to only one of them. But when the net positions of the both the buyer and seller are considered, it always amounts to zero. Hence the word Zero Sum Game suits appropriately to describe the net positions of derivative instruments. However, there are the two usual assumptions to this conclusion, that there are no taxes and no transaction costs. Settlement Mechanism Earlier equity derivative contracts were settled in cash. Howeve\n\n*Source: NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026.pdf (Page 186)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_337_337",
    "question": "Explain When a company as covered in NISM-Series-XV-Research Analyst Workbook - September 2026 (Page 181).",
    "answer": "### When a company\n\n181 When a company’s dividend announcement deviates significantly from its past, it is better to understand the reason for the same from the company management. History of Corporate Actions Corporate actions such as dividends, bonuses, splits and rights issues affect the company’s share price in various ways. Much more to this subject is covered in the dedicated unit dealing with corporate actions. Ownership and Insiders’ Sales and Purchase of Stocks in The Past Owners, being closest to the business, have most information about the nuances of the business. They are better informed of the performance of the company. They also act in the market (buy/sell shares of the company) under the defined guidelines of SEBI. While analysing a business, analysts may get good insight by looking at the actions of the promoters/insiders in the market. It is interesting to quote Peter Lynch on the subject – “insiders can sell for a variety of reasons and it not necessarily ring alarm bells, but if insid\n\n*Source: NISM-Series-XV-Research Analyst Workbook - September 2026.pdf (Page 181)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_338_338",
    "question": "Explain CHAPTER 9 as covered in NISM-Series-XV-Research Analyst Workbook - September 2026 (Page 187).",
    "answer": "### CHAPTER 9\n\n187 CHAPTER 9: CORPORATE ACTIONS 9.1 Philosophy of Corporate Actions A company initiates several actions, apart from those related to its business, that have a direct implication for its stakeholders. These include sharing of surplus with the shareholders in the form of dividend, changes in the capital structure through further issue of shares, buy backs, mergers and acquisitions, corporate restructuring, and delisting, raising debt and others. In a company that has made a public issue of shares, the interest of the minority investors must be protected. Corporate actions are regulated by provisions of the following: • Provisions of the Companies Act, 2013, • Relevant regulations of SEBI, and • Terms of the listing agreement entered into with the stock exchange All corporate actions therefore need to follow the requirements prescribed by these regulations. This includes giving notice to the regulators, stake holders and following the disclosure norms laid down in the applicable clauses.\n\n*Source: NISM-Series-XV-Research Analyst Workbook - September 2026.pdf (Page 187)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_339_339",
    "question": "Explain There are several corporate actions possible and some of them as covered in NISM-Series-XV-Research Analyst Workbook - September 2026 (Page 188).",
    "answer": "### There are several corporate actions possible and some of them\n\n188 the records on this date become eligible shareholders to receive notice of the relevant corporate action and benefit. There are several corporate actions possible and some of them are defined below: 9.2 Dividend Post-tax Profits in a business belong to the shareholders and a company can broadly do two things with those profits – retain them for investment in the business or return to the shareholders. If a company chooses to return money to all shareholders in equal proportion, it is said to have 'declared a dividend'. In practice, companies distribute part of the profits and retain part of the profits in the business. The proportion of distribution and retention of profits will depend upon the opportunities available for ploughing back the profits into the business, nature of management, expectation of shareholders and ultimately the availability of cash in the business to distribute to the shareholders. A company may declare 'interim dividends' during the financial year and a 'fi\n\n*Source: NISM-Series-XV-Research Analyst Workbook - September 2026.pdf (Page 188)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_340_340",
    "question": "Explain If it issues another 10 lakhs shares to fresh set of investor as covered in NISM-Series-XV-Research Analyst Workbook - September 2026 (Page 189).",
    "answer": "### If it issues another 10 lakhs shares to fresh set of investor\n\n189 have 10 lakhs shares of Rs.10 each, amounting to an issued and paid-up capital of Rs. 1 crore. If it issues another 10 lakhs shares to fresh set of investors, to increase its capital, the proportion held by existing shareholders will come down by half, as the issued and paid up capital has doubled. This is called as dilution of holdings. To prevent this, Companies Act requires that a company which wants to raise more capital through an issue of shares must first offer them to the existing shareholders and such an offer of shares is called a rights issue. Subscribing to the rights issue is choice and not compulsion for investors. They may buy shares offered to them under rights issue or let the choice expire without any action or may choose to transfer their rights/entitlement to another person for consideration (sell) or without consideration (under love and affection). This is called renunciation of rights. Rights entitlements also get traded on the stock exchange for a defined pe\n\n*Source: NISM-Series-XV-Research Analyst Workbook - September 2026.pdf (Page 189)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_341_341",
    "question": "Explain In the books of the seller as covered in 12 NISM-Series-VIII Equity Derivatives Certification Examination (Page 192).",
    "answer": "### In the books of the seller\n\n191 In the books of the seller/writer: • The seller/writer will recognise premium as an income in the profit and loss account. • On exercise of the option, the seller/writer will pay the adverse difference, between the final settlement price as on the exercise/ expiry date and the strike price. Such payment will be recognised as a loss. • As soon as an option gets exercised, margin paid towards such an option will be released by the exchange, which should be credited to \"Equity Index/ stock Option Margin Account\" and the bank account will be debited. Accounting at the time of squaring off of an option contract • The difference between the premium paid and received on the squared off transactions should be transferred to the profit and loss account. • Accounting treatment is the same as above in the books of the seller/ writer for margin money released on the squaring off of an option contract. • For working out profit or loss in case of outstanding multiple options of the same stock / \n\n*Source: 12 NISM-Series-VIII Equity Derivatives Certification Examination.pdf (Page 192)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_342_342",
    "question": "Explain CHAPTER 10 as covered in 12 NISM-Series-VIII Equity Derivatives Certification Examination (Page 198).",
    "answer": "### CHAPTER 10\n\n197 CHAPTER 10: SALES PRACTICES AND INVESTORS PROTECTION SERVICES The finance sector has an important role to play in an economy. It has the responsibility of ensuring stable markets and supporting the real economy. The primary function of a financial institution is to provide sustainable financial services. Giving good advice and having excellent customer service is a precondition for long-term success of any financial institution. Financial Institutions should have a customer-oriented approach, where sales of products are customer led and always accompanied by correspondingly efficient and appropriate advice. It can be summarily stated that: “Customers have the right to get good advice; employees of financial services firms have the duty to give good advice.” A favourable model should be developed in cooperation between company, its employees and intermediaries in the finance sector to ensure the best possible framework for increasing customer satisfaction. In the recent past, naïve \n\n*Source: 12 NISM-Series-VIII Equity Derivatives Certification Examination.pdf (Page 198)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_343_343",
    "question": "Explain Cut-off Time and Time Stamping As seen earlier, the sale and as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 192).",
    "answer": "### Cut-off Time and Time Stamping As seen earlier, the sale and\n\n192 9.9 Cut-off Time and Time Stamping As seen earlier, the sale and re-purchase prices are a function of the applicable NAV. In order to ensure fairness to investors, SEBI has prescribed cut-off timing to determine the applicable NAV. The provisions, which are uniformly applicable for all mutual funds, are as follows: Type of Scheme Transaction Cut off time Applicable NAV Equity oriented funds and debt funds (except liquid and overnight funds) in respect of transaction of any amount78 Purchases and Switch ins 3.00 pm Irrespective of the time of receipt of application, NAV of the business day on which the funds are available for utilisation without availing of any credit facility before the cut-off time of that day is applicable. Type of Scheme Transaction Cut off time Applicable NAV Liquid fund and Overnight Funds Purchases and Switch ins 1.30 pm If application received up to the cut off on a day and funds are available for utilisation before the cut-off time, without availing any cre\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 192)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_344_344",
    "question": "Explain Irrespective of the time of receipt of applications, where th as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 193).",
    "answer": "### Irrespective of the time of receipt of applications, where th\n\n193 Irrespective of the time of receipt of applications, where the funds are not available for utilisation before the cut-off time, without availing any credit facility, whether intra- day or otherwise, the closing NAV of the day immediately preceding the day on which the funds are available for utilisation. Equity Oriented Funds, Debt funds (Other than Liquid funds) Redemptions and Switch outs 3.00pm Same day NAV if received before cut off time. Next business day NAV for applications received after cut off time. Type of Scheme Transaction Cut off time Applicable NAV Liquid funds Redemptions and Switch outs 3.00 pm NAV of day immediately preceding the next business day, if received before cut off time. If redemption request is received through Instant Access Facility (IAF)up to the cut off time, then the lower of: (a) NAV of previous calendar day and (b) NAV of calendar day on which application is received Next business day NAV for applications received after cut off time. If redemptio\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 193)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_345_345",
    "question": "Explain These are explained with some examples below as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 194).",
    "answer": "### These are explained with some examples below\n\n194 These are explained with some examples below: Consider the following case as an example: Assume that in a particular week, Monday, Wednesday, Thursday and Friday are business days, whereas all the other days are non-business days. The week would look as under:  Sunday – non-business day  Monday – business day  Tuesday – non-business day  Wednesday – business day  Thursday – business day  Friday – business day  Saturday – non-business day Given the above details, the following are some examples of transactions to understand what NAV would be applicable: 1. An investor submits an application on Monday to buy units of an equity mutual fund scheme for Rs. 3,00,000. If an application is made on Monday and the fund is realized on Wednesday by 2 pm, it will be Wednesday's NAV. If funds are realized or available for utilisation on Wednesday by 5 pm, then it will be Thursday's NAV. 2. An investor makes an application to purchase units of a liquid fund If an application is made on Mon\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 194)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_346_346",
    "question": "Explain Mutual funds disclose Official Points of Acceptance as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 195).",
    "answer": "### Mutual funds disclose Official Points of Acceptance\n\n195 through the following: Mutual funds disclose Official Points of Acceptance (OPoAs) and their addresses in the SID and their website. All transaction requests need to be submitted at the OPoAs. The time stamping on the transaction requests is done at the official points of acceptance. As a convenience, the distributor may accept the transaction request from the investor, but this would need to be sent to an OPoA at the earliest. When the cut-off timing is applied, the time when it is submitted to the OPoA is relevant–not the time when the investor submits the transaction request to the distributor. These points of acceptance have time-stamping machines with a tamper-proof seal. Opening the machine for repairs or maintenance is permitted only by vendors or nominated persons of the mutual fund. Such opening of the machine has to be properly documented and reported to the Trustees. Applications are sequentially numbered from the first number of the machine to the last number of the mac\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 195)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_347_347",
    "question": "Explain KYC process issued by the KYC Registration Agency as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 196).",
    "answer": "### KYC process issued by the KYC Registration Agency\n\n196 by the acknowledgement for having completed the KYC process issued by the KYC Registration Agency (KRA). Broadly, mutual fund investors need to submit the following documents to the distributor or other capital market intermediary registered with SEBI, such as stock broker and depository participant. The information is updated in the central system of the KRA. 9.10.1 KYC Documents For the KYC process (for establishing proof of identity and address), the following documents are required:  Permanent Account Number (PAN) Card with photograph is mandatory for all applicants except those who are specifically exempt from obtaining PAN. This serves as the proof of identity. With a view to bring about operational flexibility and in order to ease the PAN verification process, SEBI has provided that market intermediaries may verify the PAN of their clients online at the Income Tax website without insisting on the original PAN card, provided that the client has presented a document for Proof\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 196)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_348_348",
    "question": "Explain PAN Exempt Investments in Mutual Funds Providing Permanent Ac as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 197).",
    "answer": "### PAN Exempt Investments in Mutual Funds Providing Permanent Ac\n\n197 Box 9.2: PAN Exempt Investments in Mutual Funds Providing Permanent Account Number (PAN) is compulsory for all mutual fund investments. An exception has been made for Micro-SIPs i.e., SIPs where annual investment (12 month rolling or April-March financial year) does not exceed Rs 50,000. Similarly, as discussed earlier in this chapter, small investors investing up to Rs. 50,000 per mutual fund per financial year do not need to provide PAN Card. Rs. 50,000 is a composite limit for the small investor’s Micro-SIP and lump sum investments together. Investment by individuals, minors and sole-proprietary firms within the limits specified above are exempted from the requirement of PAN card. However, the KYC norms have to be complied with a SEBI registered KRA. Investors must quote the PAN Exempt KYC Reference Number (PEKRN) issued by the KRA and submit a copy of the letter with the application form. Instead of the PAN, the investors (including joint holders) can submit any one of the foll\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 197)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_349_349",
    "question": "Explain KYC Registration Agencies Centralised KYC Registration Agenci as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 198).",
    "answer": "### KYC Registration Agencies Centralised KYC Registration Agenci\n\n198 9.10.2 KYC Registration Agencies Centralised KYC Registration Agencies SEBI has instituted a centralised KYC process for the capital market, including mutual funds. This is a significant benefit for the investor. Based on the completion of the KYC process with one capital market intermediary, the investor can invest across the capital market. KYC Registration Agencies (KRAs) facilitate this centralised KYC process. Once a capital market intermediary has performed an In-Person Verification (IPV) of the investor and other documentation requirements are in place, and the intermediary uploads the investor’s data to the database of a KRA, the KYC is valid across the capital market. The investor can benefit from that KYC to invest in any part of the capital market (not limited to mutual funds). SEBI circulars dated August 22, 2011, October 5, 2011, and December 26, 2013, on uniform KYC norms prescribed a standard account opening form (AOF). Part I of the form contains the basic KYC detai\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 198)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_350_350",
    "question": "Explain The services of the Central KYC Registry will be available on as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 199).",
    "answer": "### The services of the Central KYC Registry will be available on\n\n199  The services of the Central KYC Registry will be available on payment of the prescribed fee, in advance.  It shall process the KYC records received from a reporting entity for de-duplication and issue a unique KYC Identifier for each client to the reporting entity. Where a customer submits a KYC identifier to a reporting entity, then such reporting entity shall download the KYC records from the Central KYC Registry by using the KYC Identifier and shall not require a customer to submit the documents again unless:  There is a change in the information of the customer as existing in the records of the Central KYC Registry.  The current address of the client is required to be verified.  The reporting entity considers it necessary in order to verify the identity or address of the client, or to perform enhanced due diligence or to build an appropriate risk profile of the client. KYC through e-KYC service of UIDAI In consultation with the Unique Identification Authority of India (UI\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 199)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_351_351",
    "question": "Explain Participant will be considered in compliance with the KYC nor as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 200).",
    "answer": "### Participant will be considered in compliance with the KYC nor\n\n200 Participant will be considered in compliance with the KYC norms. Additional details of the investor, namely occupation, Gross Annual Income/ Net worth and Politically Exposed Persons (PEP) status are also captured in the application form by mutual funds. This is mandatory information and has to be provided both by individuals and non- individuals. Centralised KRAs have made the KYC process simpler for investors. Mutual funds, depositories, registrars and transfer agents, KYD compliant mutual fund distributors and brokers are authorised to facilitate the KYC documentation of investors. 9.10.3 KYC Process KYC Process entails the following:  The requisite form has to be filled-in along with supporting documents. The supporting documents (identity and address proof) are verified with the original documents. Alternatively, the investor can provide a True Copy attested by a Notary Public, Gazetted Officer or Manager of a Scheduled Commercial Bank.  The original documents of the identit\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 200)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_352_352",
    "question": "Explain The national exchanges in which commodity derivatives are cur as covered in NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026 (Page 194).",
    "answer": "### The national exchanges in which commodity derivatives are cur\n\n194 obtaining a certificate of registration from the SEBI. The national exchanges in which commodity derivatives are currently traded in India are: Multi Commodity Exchange of India Limited (MCX), National Commodity & Derivatives Exchange Limited (NCDEX), Indian Commodity Exchange Limited (ICEX), National Stock Exchange of India Limited (NSE) and BSE Limited (Bombay Stock Exchange). Commodities that are traded on Indian exchanges can be grouped into four major categories: Bullion, Metals, Energy and Agriculture. Currency derivatives Unlike any other traded asset class, the most significant part of the currency market is the concept of currency pairs. In the currency market, while initiating a trade you buy one currency and sell another currency. Every trade in FX market is a currency pair: one currency is bought with or sold for another currency. In case of currency derivatives, the underlying is an exchange rate. Currency risks could be managed through any of the currency derivatives \n\n*Source: NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026.pdf (Page 194)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_353_353",
    "question": "Explain CHAPTER 11 as covered in NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026 (Page 199).",
    "answer": "### CHAPTER 11\n\n199 CHAPTER 11: MUTUAL FUNDS 11.1 Meaning and features of Mutual Fund Mutual funds are investment products available to investors through which they can invest in an asset class of their choice such as equity, debt, gold or real estate. Investors who may not want to invest directly in financial markets may instead get exposure to the same securities through a mutual fund. There are multiple entities involved in the activities of a mutual fund business. All these entities are regulated by SEBI for their eligibility in terms of experience and financial soundness, range of responsibilities and accountability. A mutual fund is set up by a sponsor, who is its promoter. Trustees are appointed to take care of the interests of the investors in the various schemes launched by the mutual fund. An asset management company (AMC) is appointed to manage the activities related to launching a scheme, marketing it, collecting funds, investing the funds according to the scheme’s investment objectives an\n\n*Source: NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026.pdf (Page 199)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_354_354",
    "question": "Explain Taxation as covered in NISM-Series-XV-Research Analyst Workbook - September 2026 (Page 193).",
    "answer": "### Taxation\n\n193 • Taxation: A profitable company can buy a loss making company to enjoy tax shield against the losses of the target company. The shareholding pattern of a listed company may change due to a substantial acquisition of shares and voting rights by an acquirer and persons acting in concert with the acquirer. SEBI (Substantial Acquisition of Shares and Takeover) Regulations, 1997, provide relevant triggers and requirements for an acquirer and offer an opportunity to public shareholders to exit from the company in such situations, if they choose to do so. 9.8 Demerger / Spin-off A spin-off occurs when a company carves one or more of its existing businesses on to a separate company. In case of a spin-off, the shareholders on the record date will be eligible to receive shares in the new company in proportion to the shares they held in the parent company. For example, in April 2018, Adani Enterprise spun-off its renewable energy business to a new company Adani Green Energy Limited. Sharehol\n\n*Source: NISM-Series-XV-Research Analyst Workbook - September 2026.pdf (Page 193)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_355_355",
    "question": "Explain Buyback of shares can be done only out of the reserves and su as covered in NISM-Series-XV-Research Analyst Workbook - September 2026 (Page 195).",
    "answer": "### Buyback of shares can be done only out of the reserves and su\n\n195 Buyback of shares can be done only out of the reserves and surplus available with the company. The shares bought back are extinguished by the company within stipulated time frame and that leads to a reduction in its share capital. To be eligible for a share buyback, a company should not have defaulted on its payment of interest or principal on debentures/fixed deposits/any other borrowings, redemption of preference shares or payment of dividend declared. The shares can be bought back using the tender method by making an offer to existing shareholders on a proportionate basis or from the open market through a book building process or through the stock exchange or from odd lot holders. The company needs to pass a special resolution specifying the timeframe for buy back and maximum price at which the buyback will be made. As buyback of shares result in the reduction of outstanding shares, even if there is no change in the P/L, it would result in increased EPS for post buy back shareho\n\n*Source: NISM-Series-XV-Research Analyst Workbook - September 2026.pdf (Page 195)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_356_356",
    "question": "Explain No minority shareholder can be forced to exit at the time of as covered in NISM-Series-XV-Research Analyst Workbook - September 2026 (Page 196).",
    "answer": "### No minority shareholder can be forced to exit at the time of\n\n196 No minority shareholder can be forced to exit at the time of delisting of shares from the stock exchanges. A delisted share can come for relisting. SEBI through its regulations specifies the time limit post which a company can relist its shares. As per SEBI (Delisting of Equity Shares) Regulation of 2009, a company can apply for relisting (i) five years after delisting in the case of voluntary delisting and (ii) ten years after delisting in the case of compulsory delisting. 9.13 Share Swap Swap, simply means, exchange of something. Accordingly, share swap means exchanging one set of shares with another set of shares. Term share swap is often used during a merger or acquisition of a company when acquiring company uses its own stock as cash to purchase the business. Each shareholder of the acquired company receives a pre-determined amount of shares from the acquiring company. Before the swap occurs, each party must accurately value its company so that a fair swap ratio can be calcula\n\n*Source: NISM-Series-XV-Research Analyst Workbook - September 2026.pdf (Page 196)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_357_357",
    "question": "Explain The disclosure document about derivative products contains in as covered in 12 NISM-Series-VIII Equity Derivatives Certification Examination (Page 204).",
    "answer": "### The disclosure document about derivative products contains in\n\n203 The disclosure document about derivative products contains information describing the mechanics and risks of derivatives trading, transaction costs, margin requirements and tax consequences of margin trading. In view of the increasing participation of retail or individual investors in the equity futures and options segment, there is a need to ensure informed decision-making by such investors after due consideration of the risks involved in the trading of equity derivatives. Hence, in addition to the usual practice of issuing a Risk Disclosure Document while opening a new client’s account, brokers are now required to display certain ‘Risk Disclosure’ facts on their websites. These facts should pop up on the screen whenever clients log in to their trading account with the broker. The client should be allowed to proceed only after acknowledging these facts. These Risk Disclosure facts are an outcome of a study published by SEBI in January 2023, based on annual profits and losses incur\n\n*Source: 12 NISM-Series-VIII Equity Derivatives Certification Examination.pdf (Page 204)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_358_358",
    "question": "Explain In a nutshell, the following safeguards are to be followed wh as covered in 12 NISM-Series-VIII Equity Derivatives Certification Examination (Page 206).",
    "answer": "### In a nutshell, the following safeguards are to be followed wh\n\n205 transaction. In a nutshell, the following safeguards are to be followed while accepting the clients: • No account is opened in a fictitious/benami name or on an anonymous basis. • Factors of risk perception (in terms of monitoring suspicious transactions) of the client are clearly defined having regard to client’s location (registered office address, correspondence addresses and other addresses if applicable), nature of business activity, trading turnover, etc. and manner of making payment for transactions undertaken. The parameters should enable classification of clients into low, medium and high risk. Clients of special category may, if necessary, be classified even higher. Such clients require higher degree of due diligence and regular update of KYC profile. • Documentation requirement and other information to be collected in respect of different classes of clients depending on perceived risk and having regard to the requirement to the Prevention of Money Laundering Act 2002, gu\n\n*Source: 12 NISM-Series-VIII Equity Derivatives Certification Examination.pdf (Page 206)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_359_359",
    "question": "Explain Client Identification Procedure as covered in 12 NISM-Series-VIII Equity Derivatives Certification Examination (Page 208).",
    "answer": "### Client Identification Procedure\n\n207 Client Identification Procedure • The ‘Know your Client’ (KYC) policy should clearly spell out the client identification procedure to be carried out at different stages i.e., while establishing the intermediary – client relationship, while carrying out transactions for the client or when the intermediary has doubts regarding the veracity or the adequacy of previously obtained client identification data. • The client should be identified by the intermediary by using reliable sources including documents/information. The intermediary should obtain adequate information to satisfactorily establish the identity of each new client and the purpose of the intended nature of the relationship. • The information should be adequate to satisfy competent authorities (regulatory / enforcement authorities) in future that due diligence was observed by the intermediary in compliance with the Guidelines. Each original document should be seen prior to acceptance of a copy. • Failure by a prospective cl\n\n*Source: 12 NISM-Series-VIII Equity Derivatives Certification Examination.pdf (Page 208)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_360_360",
    "question": "Explain Aadhaar card, as covered in 12 NISM-Series-VIII Equity Derivatives Certification Examination (Page 209).",
    "answer": "### Aadhaar card,\n\n208 (i) Aadhaar card, (ii) Passport, (iii) Driving licence, (iv) Voter ID card, (v) Bank account statement, (vi) Ration card, (vii) Telephone bill, Electricity bill or Gas bill, (viii) Letter from a recognized public authority. 2. Accounts of Company • Name of the company • Principal place of business • Mailing address of the company • Telephone/Fax number Documents Required: (i) Certificate of incorporation and Memorandum & Articles of Association, (ii) Resolution of the Board of Directors to open an account and identification of those who have authority to operate the account, (iii) Power of Attorney granted to its managers, officers or employees to transact business on its behalf, (iv) Copy of PAN allotment letter, (v) Copy of the telephone bill. 3. Accounts of Partnership Firms • Legal name • Address • Names of all partners and their addresses • Telephone numbers of the firm and partners Documents required: (i) Registration certificate, if registered, (ii) Partnership deed, (iii) P\n\n*Source: 12 NISM-Series-VIII Equity Derivatives Certification Examination.pdf (Page 209)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_361_361",
    "question": "Explain In-person verification on video call and digitally signs the as covered in 12 NISM-Series-VIII Equity Derivatives Certification Examination (Page 210).",
    "answer": "### In-person verification on video call and digitally signs the\n\n209 investor fills the account opening form online on the broker’s website or digital platform or app, submits scanned proofs of the proof of identity and proof of address, completes the In-person verification on video call and digitally signs the document. Unique Client Code After the completion of the KYC process, the broker allots a Unique Client Code (UCC) to the client who is being on-boarded. The UCC is linked to the PAN of the client and serves as an exclusive identification of the client. The UCC requirement was introduced in order to facilitate maintaining database of clients and to strengthen the KYC norms. The broker is required to upload the UCC details to the stock exchanges/clearing corporation. The client’s trading account is activated only after the UCC is generated and mapping of the UCC with the client’s name, address and other details in the KYC form is completed. In the past there have been many instances of the broker diverting or misappropriating a client’s securi\n\n*Source: 12 NISM-Series-VIII Equity Derivatives Certification Examination.pdf (Page 210)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_362_362",
    "question": "Explain The process involves the investor visiting the app or the onl as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 201).",
    "answer": "### The process involves the investor visiting the app or the onl\n\n201 The process involves the investor visiting the app or the online website of the Registered Intermediary (RI) and then filling up the KYC form online along with the submission of documents too online. Details like the name, photograph, address, mobile number, email id, bank details of the investor are captured online along with the PAN, signed cancelled cheque which is provided through eSign. This is then verified through various means. The mobile number and email are verified through a One Time Password (OTP) or other verifiable mechanism. The Aadhar number is verified through the UIDAI authentication system, PAN is verified through the online Tax database, bank account system is verified through penny drop mechanism or some other mechanism using API of the bank. Any other officially verified documents have to be submitted through Digi locker or eSign mechanism. Once this is done the online process can be completed by the investor taking a printout of the KYC form and submitting th\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 201)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_363_363",
    "question": "Explain Additional Requirements applicable for Institutional Investor as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 202).",
    "answer": "### Additional Requirements applicable for Institutional Investor\n\n202 9.10.4 Additional Requirements applicable for Institutional Investors Since institutional investors are not natural persons, authorised individuals invest on behalf of the institution. Therefore, the following additional documents are essential:  Eligibility for the investing institution to invest. For instance, a company/trust is eligible to invest under the laws of the country, but the company’s own incorporation documents (Memorandum of Association and Articles of Association or Trust Deed) may not have provided for such investments. The company/trust cannot invest if its incorporation documents do not provide for investments of this type. Similarly, in some states, permission of the Charity Commissioner is necessary, before Religious and Charitable Trusts can invest.  Authorisation for the investing institution to invest. This is typically in the form of a Board Resolution.  Authorisation for the official to sign the documents on behalf of the investing institution. This aga\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 202)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_364_364",
    "question": "Explain Passport together with self-attested copy and the UBO declara as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 203).",
    "answer": "### Passport together with self-attested copy and the UBO declara\n\n203 PAN/Passport together with self-attested copy and the UBO declaration form has to be submitted to the AMC/RTA. In case there is a change in the UBO then the same should be intimated to the AMC/RTA. 9.10.5 Foreign Account Tax Compliance Act and Common Reporting Standards To comply with the requirements of the Foreign Account Tax Compliance Act (FATCA) and Common Reporting Standards (CRS) provisions, financial institutions, including mutual funds, are required to undertake a due diligence process to identify foreign reportable accounts and collect such information as required under the said provisions and report the same to the US Internal Revenue Service/any other foreign government or to the Indian Tax Authorities for onward transmission to the concerned foreign authorities. The application form requires information to be provided if the citizenship/nationality/place of birth/tax residency are places other than India for all categories of investors. The countries of tax residency a\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 203)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_365_365",
    "question": "Explain Thus, the investor acquires his units at lower than the avera as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 204).",
    "answer": "### Thus, the investor acquires his units at lower than the avera\n\n204 Thus, the investor acquires his units at lower than the average of the NAV on the 6 transaction dates during the 6 months – a reason why this approach is also called Rupee Cost Averaging. Systematic investing allows investors to buy into a volatile market overtime at an average price without having to predict market movements. It is easier for investors to generate the smaller amounts required to invest through a periodic investment plan than the large sums required to make lump sum investments. Saving for goals becomes easier when investible surpluses are periodically invested. Mutual funds make it convenient for investors to lock into SIPs by investing through Post- Dated Cheques (PDCs), NACH or Standing Instructions (SI). An SIP can be used to initiate a fresh purchase in a scheme and open a folio or make additional purchases in an existing folio. The initial investment to initiate an SIP purchase is typically lower than that for a lump-sum purchase. An SIP can also be initiated\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 204)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_366_366",
    "question": "Explain Execution of Systematic Transactions Each tranche of a system as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 210).",
    "answer": "### Execution of Systematic Transactions Each tranche of a system\n\n210 Execution of Systematic Transactions Each tranche of a systematic transaction will be executed at the applicable NAV on the date of the transaction. In case of transfers, each leg of the transfer (redemption and purchase) will be executed at the applicable NAV for each scheme. The investor will have to bear the loads and taxes as applicable. A systematic transaction can be cancelled at any time by giving the mutual fund notice in writing. Triggers It is not uncommon for investors to rue missed opportunities of buying or selling because they could not give the requisite instructions in time. This is addressed through the trigger option that is offered by some mutual funds. For instance, an investor can book profits by specifying that the units would be re-purchased if the market reaches a particular level. In that case, once the market reaches that level, the units would be re-purchased, without the need for going through a separate re-purchase documentation. It stands to reason tha\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 210)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_367_367",
    "question": "Explain Net Assets The assets of a mutual fund scheme are the current as covered in NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026 (Page 201).",
    "answer": "### Net Assets The assets of a mutual fund scheme are the current\n\n201 11.2.3 Net Assets The assets of a mutual fund scheme are the current value of the portfolio of securities held by it. There may be some current assets such as cash and receivables. Together they form the total assets of the scheme. From this, the fees and expenses related to managing the fund such as fund manager’s fees, charges paid to constituents, regulatory expenses on advertisements and such are deducted to arrive at the net assets of the scheme. This belongs to the investors in the fund who have been allotted units and no other entity has a claim to it. The Net assets of a scheme will go up whenever investors buy additional units in the scheme and bring in funds, or when the value of the investments held in the portfolio goes up, or when the securities held in the portfolio earns income such as dividends from shares or interest on bonds held. Similarly, the net assets of the scheme will go down if investors take out their investments from the scheme by redeeming their units o\n\n*Source: NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026.pdf (Page 201)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_368_368",
    "question": "Explain Value of portfolio falls 100000 9000 11 as covered in NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026 (Page 202).",
    "answer": "### Value of portfolio falls 100000 9000 11\n\n202 decrease in the outstanding units. Value of portfolio falls 100000 9000 11.11 A decrease in net assets has led to a fall in NAV Investor buys 1000 units when NAV is Rs.11.11 111110 1000 11.11 No change in NAV since the addition to net assets brought in by the investor is offset by an increase in units The value of a mutual fund investor’s investment is calculated using the NAV. If an investor has invested 1,000 units in the scheme at Rs.10, the value of the investment is Rs.10,000. When the NAV goes up to Rs.12, the value of the investment also goes up to Rs.12,000 and when the NAV goes down to Rs.11.11 the value of the investment comes down to Rs.11,110. A redemption or additional investment will not directly affect the NAV since the transactions are conducted at the NAV. In the above example, consider the impact if hypothetically the investor buying 1,000 units when the NAV is Rs.11.11, is allotted units at the face value of Rs.10. The investor will bring in Rs.10,000 (100* Rs.10\n\n*Source: NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026.pdf (Page 202)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_369_369",
    "question": "Explain The price is taken from the market where the security is trad as covered in NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026 (Page 203).",
    "answer": "### The price is taken from the market where the security is trad\n\n203 a daily basis at current value is called marking to market. The price is taken from the market where the security is traded. If the security is not traded or the price available is stale, then SEBI has laid down the method for valuing such securities. 11.3 Features of and differences between Open-ended schemes, Close-ended schemes, Interval schemes and Exchange Traded Funds (ETFs) 11.3.1 Open- ended and Closed-end Schemes Mutual fund schemes can be structured as open-ended or closed-end schemes. An open- ended scheme allows investors to invest in additional units and redeem investment continuously at current NAV. The scheme is for perpetuity unless the investors decide to wind up the scheme. The unit capital of the scheme is not fixed but changes with every investment or redemption made by investors. A closed-end scheme is for a fixed period or tenor. It offers units to investors only during the new fund offer (NFO). The scheme is closed for transactions with investors after this. \n\n*Source: NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026.pdf (Page 203)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_370_370",
    "question": "Explain Regulatory Framework of Mutual Funds The Securities and Excha as covered in NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026 (Page 204).",
    "answer": "### Regulatory Framework of Mutual Funds The Securities and Excha\n\n204 11.4 Regulatory Framework of Mutual Funds The Securities and Exchange Board of India (SEBI) is the primary regulator of mutual funds in India. SEBI’s Regulations called the SEBI (Mutual Funds) Regulations, 1996, along with amendments made from time to time, govern the setting up a mutual fund and its structure, launching a scheme, creating and managing the portfolio, investor protection, investor services and roles and responsibilities of the constituents. Apart from SEBI, other regulators such as the RBI are also involved for specific areas which involve foreign exchange transactions such as investments in international markets and investments by foreign nationals and the role of the banking system in the mutual funds industry in India. The Association of Mutual Funds in India (AMFI) is the industry body that oversees the functioning of the industry and recommends best practices to be followed by the industry members. It also represents the industry’s requirements to the regulator\n\n*Source: NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026.pdf (Page 204)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_371_371",
    "question": "Explain Equity Funds Equity funds invest in a portfolio of equity sha as covered in NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026 (Page 205).",
    "answer": "### Equity Funds Equity funds invest in a portfolio of equity sha\n\n205 11.5.1 Equity Funds Equity funds invest in a portfolio of equity shares and equity related instruments. Since the portfolio comprises of the equity instruments, the risk and return from the scheme will be similar to directly investing in equity markets. Equity funds can be further categorized on the basis of the strategy adopted by the fund managers to manage the fund. a) Passive & Active Funds Passive funds invest the money in the companies represented in an index such as Nifty or Sensex in the same proportion as the company’s representation in the index. There is no selection of securities or investment decisions taken by the fund manager as to when to invest or how much to invest in each security. Active funds select stocks for the portfolio based on a strategy that is intended to generate higher return than the index. Active funds can be further categorized based on the way the securities for the portfolio are selected. b) Diversified Equity funds Diversified equity funds inves\n\n*Source: NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026.pdf (Page 205)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_372_372",
    "question": "Explain Based on Themes Theme-based funds invest in multiple sectors as covered in NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026 (Page 207).",
    "answer": "### Based on Themes Theme-based funds invest in multiple sectors\n\n207 e) Based on Themes Theme-based funds invest in multiple sectors and stocks that form part of a theme. For example, if the theme is infrastructure then companies in the infrastructure sector, construction, cement, banking and logistics will all form part of the theme and be eligible for inclusion in the portfolio. They are more diversified than sector funds but still have a high concentration risks. An open-end thematic fund should invest at least 80% of the total assets in the equity and equity-related instruments of the identified sector. Under Thematic Category of mutual funds, any scheme under the ESG category can be launched with one of the following strategies - a. Exclusion b. Integration c. Best-in-class & Positive Screening d. Impact investing e. Sustainable objectives f. Transition or transition related investments. f) Based on Investment Style The strategy adopted by the fund manager to create and manage the fund’s portfolio is a basis for categorizing funds. The investme\n\n*Source: NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026.pdf (Page 207)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_373_373",
    "question": "Explain At least 65 as covered in NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026 (Page 208).",
    "answer": "### At least 65\n\n208 At least 65% of the total assets of the dividend yield fund should be invested in equity and equity-related instruments.  Focussed funds hold a concentrated portfolio of securities. SEBI’s regulation limits the number of stocks in the portfolio to 30. The risk in such funds may be higher because the extent of diversification in the portfolio is lower. g) Equity Linked Savings Schemes (ELSS) ELSS is a special type of open-end equity fund scheme which provides the investor with the tax deduction benefits under under section 123 (corresponding to section 80C of the Income- tax Act, 1961)up to a limit of Rs.1,50,000 per year provided the investor is filing under old tax regime. An ELSS must hold at least 80% of the portfolio in equity securities. The investment made by the investor is locked-in for a period of three years during which it cannot be redeemed, transferred or pledged. 11.5.2 Debt Funds Debt funds invest in government bonds, corporate bonds, and money market securities, ea\n\n*Source: NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026.pdf (Page 208)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_374_374",
    "question": "Explain The next category of debt funds combines short term debt secu as covered in NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026 (Page 209).",
    "answer": "### The next category of debt funds combines short term debt secu\n\n209 The next category of debt funds combines short term debt securities with a small allocation to longer term debt securities. Short term plans earn interest from short term securities and interest and capital gains from long term securities. Fund managers take a call on the exposure to long term securities based on their view for interest rate movements. If interest rates are expected to go down, these funds increase their exposure to long term securities to benefit from the resultant increase in prices. The volatility in returns will depend upon the extent of long-term debt securities in the portfolio. Short term funds may provide a higher level of return than liquid funds and ultra-short term funds, but will be exposed to higher mark to market risks. Open-ended debt schemes investing in the above stated manner are categorised by SEBI in the following manner:  Short term funds invest in debt and money market instruments such that the Macaulay duration of the fund is between 1 year-\n\n*Source: NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026.pdf (Page 209)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_375_375",
    "question": "Explain Corporate debt securities enable higher interest income due t as covered in NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026 (Page 210).",
    "answer": "### Corporate debt securities enable higher interest income due t\n\n210 Corporate debt securities enable higher interest income due to the credit risk associated with them. In the corporate bond market, an income fund tries to manage interest income from buying bonds at a spread to Government securities and manages capital gains by taking a view on the interest rate movements and credit spread. Thus, income funds feature both interest rate risk and credit risk. Open-end debt schemes investing in the above stated manner are categorised by SEBI in the following manner:  Long Term fund invests in debt and money market securities such that the Macaulay duration of the portfolio is greater than 7 years.  Dynamic Term Fund is an open-ended dynamic debt scheme investing across duration.  Corporate bond fund invests at least 80% of total assets in corporate debt instruments with rating of AA+ and above.  Credit Risk Funds invest a minimum of 65% of total assets in corporate debt instruments rated AA and below.  Banking and PSU fund invests a minimum of 80\n\n*Source: NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026.pdf (Page 210)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_376_376",
    "question": "Explain Risk Free Rate, as covered in NISM-Series-XV-Research Analyst Workbook - September 2026 (Page 205).",
    "answer": "### Risk Free Rate,\n\n205 Where: Rf = Risk Free Rate, (Rm – Rf) = Market risk premium (MRP), and β = Beta. β * (Rm – Rf) is the equity risk premium to be compensated to the investor over and above the risk free rate of return. The Weighted Average Cost of Capital of the firm (WACC) is then calculated as under: WACC = [Ke * Equity / (Equity+ Debt)] + [Kd * (1-Tax)* Debt / (Equity+ Debt)] = [Ke * We] + [Kd * (1-Tx)*Wd] Where Kd = Cost of Debt, Wd = Weight of Debt capital in the business, Ke = Cost of Equity, We = Weight of Equity capital in the business The free cash flows are then discounted at the appropriate discount rate to arrive at the Enterprise Value (EV) of the firm or the value of equity, as the case may be. DCF valuations may result in erroneous output if sufficient rigor does not go into estimating the cash flows and discount rate. 10.6 Relative valuation As seen above, DCF method throws up a number on valuation based on stream of cash flows, their expected timings and a discount rate. It is a com\n\n*Source: NISM-Series-XV-Research Analyst Workbook - September 2026.pdf (Page 205)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_377_377",
    "question": "Explain FIU-IND as covered in 12 NISM-Series-VIII Equity Derivatives Certification Examination (Page 211).",
    "answer": "### FIU-IND\n\n210 Unit – India (FIU-IND) set up by the Government to detect possible attempts at money laundering. For deciding whether a transaction is suspicious, the broker must be guided by the definition of a suspicious transaction under the PMLA rules. Some examples of suspicious transactions are as follows: • Clients whose identity verification seems difficult or clients that appear not to cooperate • Asset management services for clients where the source of the funds is not clear or not in keeping with clients’ apparent standing / business activity • Substantial increases in business without apparent cause • Clients transferring large sums of money to or from overseas locations with instructions for payment in cash • Attempted transfer of investment proceeds to apparently unrelated third parties According to the STR regulations, any suspicious transaction must be immediately notified to the Money Laundering Control Officer or other designated officer within the intermediary. However, it must\n\n*Source: 12 NISM-Series-VIII Equity Derivatives Certification Examination.pdf (Page 211)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_378_378",
    "question": "Explain Investors Grievance Redressal Mechanism Investor Grievance Re as covered in 12 NISM-Series-VIII Equity Derivatives Certification Examination (Page 212).",
    "answer": "### Investors Grievance Redressal Mechanism Investor Grievance Re\n\n211 10.4 Investors Grievance Redressal Mechanism Investor Grievance Redressal Mechanism / Investor Service Department is a very important department and is considered as a key regulatory function of SEBI in terms of monitoring exchanges under SECC Regulation 2012. Further, having a proper mechanism of investor grievance redressal is a must and is an ongoing condition for eligibility of membership of the Exchange under Brokers Regulation 2026. Investors can approach the Investors Grievance Division (IGD) of the exchange for redressal of their grievances. The Exchange has a mechanism of resolving disputes by coordinating with the member and the complainant. Exchanges generally entertain complaints against trading members in respect of the following: 1. Non-receipt of documents such as member-client agreement, contract notes, settlement of accounts, order trade log, etc. 2. Non-refund of margin money 3. Trades executed without adequate margins 4. Delay or non-receipt of funds 5. Squaring \n\n*Source: 12 NISM-Series-VIII Equity Derivatives Certification Examination.pdf (Page 212)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_379_379",
    "question": "Explain The complaint is forwarded online to the entity concerned for as covered in 12 NISM-Series-VIII Equity Derivatives Certification Examination (Page 213).",
    "answer": "### The complaint is forwarded online to the entity concerned for\n\n212 and allotting a unique complaint registration number to the complainant for future reference and tracking. The complaint is forwarded online to the entity concerned for its redressal and the entity concerned should upload an Action Taken Report (ATR) on the complaint. The entity must resolve the complaint within 21 days after receiving intimation from SEBI under SCORE. 10.4.1 Online Dispute Resolution in the Indian Securities Market: Leveraging the Digital Transformation The Online Dispute Resolution (ODR) Portal represents a transformative step in resolving disputes within the Indian Securities Market. Initiated by the Securities and Exchange Board of India (SEBI), this innovative platform is designed to efficiently address and resolve conflicts between investors and market participants using modern digital solutions. This guide provides an in-depth exploration of how the ODR platform operates and guides clients through lodging and resolving grievances. 10.4.2 The Purpose and the \n\n*Source: 12 NISM-Series-VIII Equity Derivatives Certification Examination.pdf (Page 213)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_380_380",
    "question": "Explain Non-compliance with regulatory standards includes failure to as covered in 12 NISM-Series-VIII Equity Derivatives Certification Examination (Page 215).",
    "answer": "### Non-compliance with regulatory standards includes failure to\n\n214 • Non-compliance with regulatory standards includes failure to adhere to SEBI’s regulations or other legal requirements. • Breach of contract - Violations of the contractual agreements between the investors and the market participants. 7. Ethical Violations • Insider trading allegations - Complaints regarding the misuse of undisclosed, material information for trading. • Market manipulation - Actions a market participant takes to deceive or mislead other investors by manipulating the price or availability of securities. 10.4.3 Process for Addressing Grievances 1. Filing the Complaint: Investors initiate the process by filing a complaint through the ODR portal, detailing the nature of their grievance against a market participant. 2. Conciliation: An attempt is made to resolve the dispute through conciliation, a less formal method where a conciliator helps the parties reach a mutual agreement. 3. Arbitration: If conciliation fails or is deemed inappropriate, the matter may be escalat\n\n*Source: 12 NISM-Series-VIII Equity Derivatives Certification Examination.pdf (Page 215)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_381_381",
    "question": "Explain If the grievance is not redressed satisfactorily, the investo as covered in 12 NISM-Series-VIII Equity Derivatives Certification Examination (Page 216).",
    "answer": "### If the grievance is not redressed satisfactorily, the investo\n\n215 1. If the grievance is not redressed satisfactorily, the investor/client may, escalate the grievance through the SCORES Portal in accordance with the process laid out therein. The Online Dispute Resolution (ODR) Portal has connectivity with the SEBI SCORES portal / SEBI Intermediary portal. 2. if the investor/client is still not satisfied with the outcome, the grievance can be taken up through the ODR Portal by initiating dispute resolution. 3. A complaint/dispute initiated through the ODR Portal will be referred to an ODR Institution empaneled by a MII. References to ODR Institutions shall be made after a review of such complaint/dispute by the relevant MII with the aim of amicable resolution and which review shall be concluded within 21 calendar days. 4. The ODR Institution that receives the reference of the complaint/dispute shall appoint a sole independent and neutral conciliator from its panel of conciliators, to reach an amicable and consensual resolution within 21 calendar d\n\n*Source: 12 NISM-Series-VIII Equity Derivatives Certification Examination.pdf (Page 216)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_382_382",
    "question": "Explain Sample questions 1 as covered in 12 NISM-Series-VIII Equity Derivatives Certification Examination (Page 219).",
    "answer": "### Sample questions 1\n\n218 Sample questions 1. When establishing a relationship with a new client, the trading member takes reasonable steps to assess the background, genuineness, beneficial identify, financial soundness of such person and his investment/trading objectives. (a) True (b) False 2. In the KYC process, Politically Exposed Persons are termed as: (a) Clients of Special Categories (b) High Networth Clients (c) Institutional Clients (d) High Risk Clients 3. _________ is allotted on client onboarding and serves as an exclusive identification of the client. (a) PAN number (b) Unique client code (c) ISIN code (d) Demat account number 4. Under the Anti-Money Laundering (AML) and Combating of Financial Terrorism (CFT) regulations, suspicious transactions must be reported to ___________. (a) Securities and Exchange Board of India (b) Central Vigilance Commission (c) Reserve Bank of India (d) Financial Intelligence Unit - India 5. SCORES is: __________. (a) Exchange’s Margin Reporting System (b) Collateral\n\n*Source: 12 NISM-Series-VIII Equity Derivatives Certification Examination.pdf (Page 219)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_383_383",
    "question": "Explain Taxation of Market Linked Debentures Market Linked Debentures as covered in NISM Series-X-B_Investment Adviser Level 2 (Page 220).",
    "answer": "### Taxation of Market Linked Debentures Market Linked Debentures\n\n219 10.5 Taxation of Market Linked Debentures Market Linked Debentures (MLDs) are financial instruments regulated in India by various laws and regulations.36 These debentures differ from traditional fixed-income investments as their returns are not fixed, instead linked to the performance of an underlying market index or security. The movement of the underlying asset determines the returns on MLDs. MLDs can be of two types: 1) Principal Protected MLDs and 2) Principal Non-Protected MLDs. Principal Protected MLDs guarantee the return of the investor's principal amount at maturity, regardless of the underlying asset's performance. Whereas, Principal Non- Protected MLDs do not guarantee the return of the principal amount at maturity. The coupon rates vary based on the performance of the underlying asset. The key features of MLDs are as follows: (a) Computation of Coupon Rate: The returns on MLDs are variable and depend on the performance of the underlying index or security. If the underly\n\n*Source: NISM Series-X-B_Investment Adviser Level 2.pdf (Page 220)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_384_384",
    "question": "Explain Non-Financial Transactions in Mutual Funds 9 as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 211).",
    "answer": "### Non-Financial Transactions in Mutual Funds 9\n\n211 9.13 Non-Financial Transactions in Mutual Funds 9.13.1 Nomination Most investors like clarity about what would happen to their unit-holding, in the unfortunate event of their demise. This clarity can be achieved by executing a Nomination Form, where the nominee’s name is specified. The nomination made in a folio applies to all the investments held under the folio. Nomination can be made in favour of number of nominees and in the manner as prescribed by SEBI. Where there are multiple nominees, the unitholder(s) must define the percentage holding for each nominee making a total of 100 percent. If the percentages are not clearly indicated, then the nomination will be made equally among the nominees. In case of a folio held in the name of a single individual, the nomination is required unless the holder specifically confirms their intent not to nominate at the time of making the application. In the case of joint holding, every unit-holder will have to sign the nomination form, irrespec\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 211)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_385_385",
    "question": "Explain Nominee to act on behalf of incapacitated investors84 Mutual as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 212).",
    "answer": "### Nominee to act on behalf of incapacitated investors84 Mutual\n\n212 Nominee to act on behalf of incapacitated investors84 Mutual fund investors have the option to empower any one of the nominees (excluding minor nominees) to operate the investor’s account / folio, if the investor is physically incapacitated, but still has the capacity to contract. Further, the investor can specify either percentage or absolute value of assets in the account / folio that can be encashed by such nominee. The investor can change such mandate any number of times without any restriction. In case of joint accounts / holdings, upon demise of one or more joint holder(s): The regulated entity shall transmit the assets held to the surviving holder(s) vide name deletion. The surviving member(s) shall receive the assets as owner(s) and not as a trustee. Regulated entities shall not place any restrictions on the number of instances an investor can make, change or cancel his/her nomination. Investors can nominate up to 10 persons in the account / folio. 9.13.2 Pledge/Lien of Uni\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 212)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_386_386",
    "question": "Explain If there are no nominations in the folio, the units are trans as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 216).",
    "answer": "### If there are no nominations in the folio, the units are trans\n\n216 holder will take precedence. If there are no nominations in the folio, the units are transmitted to the legal successors. See Box 9.3 for understanding nomination in the context of mutual fund investments. Before the transfer is affected, the mutual fund will insist on the KYC documentation from the nominee, the death certificate of the deceased unit-holder, and an indemnity against future problems for the mutual fund arising out of the transfer. SEBI had directed the AMCs to adopt a standard Transmission Request Form and a common set of documents for transmission of units as prescribed by AMFI and to make the same available on the websites of AMCs, RTAs and AMFI. Pursuant to the above, AMFI, in consultation with AMFIs Standing Committee on Operations/Compliance and Risk, has reviewed and updated the existing AMFI guidelines for Transmission of Units including the supporting documents and has introduced the Transmission Request Forms to be used under different situations.85 A reque\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 216)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_387_387",
    "question": "Explain These categories of individual investors require additional d as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 217).",
    "answer": "### These categories of individual investors require additional d\n\n217 investments are made by designated entities on their behalf. These categories of individual investors require additional documentation and process, due to their differential status with respect to taxation and mode of operation of investments or restrictions on certain components of investment activity. 9.14.1 Minor turned Major Once the minor becomes major, financial transactions are disallowed in their account. No debits or redemptions can be made in bank accounts; mutual funds folios or demat account of minors-turned-major. Minors are not eligible to sign documents, enter into contracts, or issue third party cheques. However, after a minor becomes major, they can conduct such transactions, only after their signature is attested by their banker. KYC: Minors attaining the majority will have to complete all the KYC process by submitting proof of identity and address. Banks and depositories may also insist on personal verification of the minor-turned-major. On becoming a major, the \n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 217)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_388_388",
    "question": "Explain Change in Karta of HUF For change in as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 220).",
    "answer": "### Change in Karta of HUF For change in\n\n220 9.14.3 Change in Karta of HUF For change in ‘Karta’ of a HUF, a letter is required from the new Karta stating the reason for change of Karta in mutual fund records. The respective AMC may have a specific form. Name of the deceased Karta, folio number, scheme, unit details may be mentioned in the letter signed by the new Karta. KYC documents of the new Karta and the HUF need to be provided. If the HUF is already KYC compliant, the HUF KYC need not be furnished. Along with the letter and KYC documents, the following must be enclosed:  Attested copy of death certificate  Bank certificate stating signature and details of new Karta  Indemnity bond signed by all co-parceners and new Karta 9.15 Investor transactions – turnaround times SEBI’s guidelines prescribe the turnaround times for investors’ transactions with the mutual fund. Service provided by Mutual Funds Turnaround Time NAV Calculation and disclosure On a daily basis90 Mutual Fund Schemes (other than NFO of ELSS) to remain op\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 220)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_389_389",
    "question": "Explain Both FMPs and TMFs have maturity roll-down i as covered in NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026 (Page 211).",
    "answer": "### Both FMPs and TMFs have maturity roll-down i\n\n211 maturity of 3 to 15 years have been floated. Both FMPs and TMFs have maturity roll-down i.e. with every passing day, the residual or remaining maturity comes down. Mutual fund companies typically keep FMPs in the pipeline, issuing one after another, particularly depending upon demand from corporate investors in the market. The return of an FMP depends on the yield it earns on the underlying securities. The investments may be spread across various issuers, but the tenor is matched with the maturity of the plan. An FMP structure eliminates the interest rate risk or price risk for investors if the fund is held passively until maturity. Therefore, even if the price of bonds held in the portfolio moves up or down, as long as the fund receives the interest pay-outs and the original investment on maturity, the FMP does not suffer significant risks. This makes FMPs the preferred investment in a rising interest rate environment, as investors can lock into high yields. 11.5.3 Hybrid Funds Hy\n\n*Source: NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026.pdf (Page 211)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_390_390",
    "question": "Explain Dynamic Asset Allocation or Balanced Advantage fund dynamical as covered in NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026 (Page 212).",
    "answer": "### Dynamic Asset Allocation or Balanced Advantage fund dynamical\n\n212  Dynamic Asset Allocation or Balanced Advantage fund dynamically manage investment in equity and debt instruments. Usually, they take short (contra) positions in the equity component to reduce net equity exposure, but maintain more than 65% long equity for taxation purpose.  Multi Asset Allocation Funds invest in at least three asset classes with a minimum of 10% of the total assets invested in each of the asset classes. The fund manager takes a view on which type of investment is expected to do well and will tilt the allocation towards either asset class. Within this, foreign securities will not be treated as separate asset class.  Arbitrage funds aim at taking advantage of the price differential between the cash and the derivatives markets. Arbitrage is defined as simultaneous purchase and sale of an asset to take advantage of difference in prices in different markets. The difference between the future and the spot price of the same underlying is an interest element, represent\n\n*Source: NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026.pdf (Page 212)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_391_391",
    "question": "Explain Life Cycle Fund with positive consent from the unitholders as covered in NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026 (Page 213).",
    "answer": "### Life Cycle Fund with positive consent from the unitholders\n\n213 maturity Life Cycle Fund with positive consent from the unitholders. Further an exit load of 3% would be chargeable on any exit by an investor within one year of investment; an exit load of 2% within first two years of investment and 1% in the first three years of investment. Life Cycle Funds shall follow the benchmark framework as prescribed for Multi Asset Allocation Fund. 11.5.6 Other Funds Other open-end funds categorised by SEBI in ‘Other Fund’ Category is as Fund of Fund and Exchange Traded Fund:  A Fund of Funds (FoF) is a mutual fund that invests in other mutual funds. It does not hold securities in its portfolio, but other funds that have been chosen to match its investment objective. These funds can be either debt or equity, depending on the objective of the FoF. 95% of the total assets should be invested in the underlying fund. A FoF either invests in other mutual funds belonging to the same fund house or belonging to other fund houses. FoFs belonging to various mutual \n\n*Source: NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026.pdf (Page 213)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_392_392",
    "question": "Explain Silver ETFs have gold as the underlying asset so as to provid as covered in NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026 (Page 214).",
    "answer": "### Silver ETFs have gold as the underlying asset so as to provid\n\n214  Gold/Silver ETFs have gold as the underlying asset so as to provide investment returns that, closely track the performance of domestic prices of gold/silver. Each ETF unit typically represents a proportion of weight of the metal. For every unit of ETF issued, the fund holds gold in the form of physical gold of 99.5 % purity or gold receipts/ 99.9 % purity silver bars and exchange traded commodity derivatives having silver as underlying. Gold ETFs are also allowed to invest in the gold deposit schemes of banks to a limit of 20% of the net assets of the scheme. The custodian of the fund is responsible for the safe keeping of the assets. The actual returns from gold/silver ETF may be lower than market returns due to the effect of fund management expense charged and cash holdings.  Real Estate Mutual Funds invest in real estate either in the form of physical property or in the form of securities of companies engaged in the real estate business. SEBI’s regulations require that at lea\n\n*Source: NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026.pdf (Page 214)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_393_393",
    "question": "Explain Mutual funds offer investment options for each scheme that de as covered in NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026 (Page 215).",
    "answer": "### Mutual funds offer investment options for each scheme that de\n\n215 they make on structuring their return. Mutual funds offer investment options for each scheme that define how the investor will take the returns from the investment. Most mutual funds offer an Income Distribution cum Capital Withdrawal (earlier known as dividend) option and growth option. The Income Distribution cum Capital Withdrawal option implies that the funds will pay-out the returns generated in the form of periodic dividends. There is an Income Distribution cum Capital Withdrawal re-investment option too where the dividend declared is not paid out but re-invested in the scheme. The NAV of the scheme will fall to the extent of the dividend that is paid out of its net assets. Investors should know that the amount paid as dividend can also include a part of their capital so they should check the breakup of the amount received. In the growth option, the returns generated are retained in the scheme and translates into an appreciation in the NAV, and hence the value of the investme\n\n*Source: NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026.pdf (Page 215)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_394_394",
    "question": "Explain The information provided in the application form is used by t as covered in NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026 (Page 216).",
    "answer": "### The information provided in the application form is used by t\n\n216 The information provided in the application form is used by the R&T agent of the mutual fund to create the investor folio. Purchase of Units in an NFO An investor can buy units in an NFO by submitting the application form along with the payment, at the AMCs office or designated collection centres during the NFO period. Purchase of Units in the Continuous Offer Period Once the scheme opens for transactions investors can buy units of the scheme or redeem investment or conduct other financial and non-financial transactions with the fund. The application form for purchase of units, along with the payment has to be submitted at the AMC’s office or the investor service centres. The units will be allotted to investors at the applicable NAV for the transaction. The applicable NAV will depend upon a) type of scheme, b) day of transaction, c) time of making the application, d) availability of clear funds to the mutual fund for all liquid fund purchases and for non-liquid purchases. 11.8.2 Ad\n\n*Source: NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026.pdf (Page 216)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_395_395",
    "question": "Explain The IFSC code of the account has to be given to receive the p as covered in NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026 (Page 217).",
    "answer": "### The IFSC code of the account has to be given to receive the p\n\n217 dividend, from the mutual fund at the time of making the application. The IFSC code of the account has to be given to receive the proceeds electronically through ECS, NEFT or direct credit. Direct credit facility is provided only with such banks that the mutual fund has a tie up with. Instant Access Facility (IAF) credits the redemption amount on the day of the redemption request from liquid funds for resident individual investors only. The limit for the use of this facility is Rs. 50,000 or 90% of the latest value of investment in the scheme, whichever is lower, per day per scheme per investor. In case of redemptions by an NRI, the bank account into which the redemption proceeds will be credited will depend upon whether the original investment was made from repatriable funds or domestic funds. If investments were made from an NRO or rupee account, redemption proceeds can only be credited to a similar account from which repatriation is regulated. If the investment was made from rep\n\n*Source: NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026.pdf (Page 217)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_396_396",
    "question": "Explain Dividend Reinvestment One option that is provided for mutual as covered in NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026 (Page 218).",
    "answer": "### Dividend Reinvestment One option that is provided for mutual\n\n218 11.8.5 Dividend Reinvestment One option that is provided for mutual fund investors is that of dividend reinvestment. This consists of a process where the dividend that is declared by a mutual fund scheme is actually used to purchase more units of the scheme instead of this being received as a pay-out. It is a way of ensuring that there is compounding of returns since no amount is taken out of the investment but it keeps getting invested back. The entire process consists of two transactions for the investor, both of which happen automatically without them having to do anything. The first involves the declaration of the dividend. Once this happens then the second part is completed, where the amount that is earned as dividend gets converted into new units at the NAV post the dividend declaration. 11.9 Systematic Transactions Mutual funds offer investors the facility to automate their investment and redemption transactions to meet their needs from the investment. Investors may choose t\n\n*Source: NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026.pdf (Page 218)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_397_397",
    "question": "Explain The mutual fund will notify the investor to renew an SIP in f as covered in NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026 (Page 220).",
    "answer": "### The mutual fund will notify the investor to renew an SIP in f\n\n220 The mutual fund will notify the investor to renew an SIP in force when it is close to completion of its term. Investors can choose to renew it on different terms with respect to investment amount, frequency, term and payment mode. 11.9.2 Systematic Withdrawal Plan (SWP) Investors can structure a regular pay-out from the balance held in a mutual fund investment by registering for a systematic withdrawal plan. An SWP enables recurring redemptions from a scheme over a period of time at the applicable NAV on the date of each redemption. It is a facility that provides a defined pay-out from a fund for investors who need it. Investors seeking to redeem units from a scheme can also use this facility to eliminate the price risk associated with redeeming all the required units at one point. In an SWP since the withdrawal happens at different points, the investor will be able to benefit from the NAV volatility in the period. When the NAV is high, fewer units are redeemed to pay-out the same \n\n*Source: NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026.pdf (Page 220)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_398_398",
    "question": "Explain Consider a business with net-worth is Rs as covered in NISM-Series-XV-Research Analyst Workbook - September 2026 (Page 212).",
    "answer": "### Consider a business with net-worth is Rs\n\n212 Consider a business with net-worth is Rs. 100,000, debt on the Balance Sheet is Rs. 100,000, Market capitalization is Rs. 500,000, cash and cash equivalents on the balance sheet are nil and ROCE (EBIT/Capital Employed) is 45% per annum. Capital Employed = 100,000 + 100,000 = 200,000 EV = 500,000 + 100,000 = 600,000 EV to Capital Employed Ratio = 600,000/200,000 = 3 If ROCE is 45% and the investor is paying EV which is 3 times of capital employed, the money would generate only one third of this ROCE i.e., 15% (45% on 200,000 would amount to 15% on 600,000). The investment decision will depend upon whether this is an adequate return on capital invested. For example, if the investor wants a 20% minimum return on capital, in this example, the investor would not be willing to pay EV of more than 2.25 times (45/20) of employed capital in the business viz. Rs. 450,000. 10.8.3 Net Asset Value Approach Net asset value (NAV) of equity is the market value of an entity's assets minus the value\n\n*Source: NISM-Series-XV-Research Analyst Workbook - September 2026.pdf (Page 212)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_399_399",
    "question": "Explain However, in a few cases, short-term capital gains are also ta as covered in NISM Series-X-B_Investment Adviser Level 2 (Page 226).",
    "answer": "### However, in a few cases, short-term capital gains are also ta\n\n225 added to total taxable income and are chargeable to tax as per tax rate applicable according to the status of the assessee. However, in a few cases, short-term capital gains are also taxable at concessional rate of 20% In this chapter, we will discuss the tax treatment of capital gains arising from the following equity products: i. Listed Equity Shares ii. Unlisted Equity Shares iii. Preference shares iv. Share warrants v. Equity Oriented Mutual Funds vi. Equity Derivatives 11.2 Listed Equity Shares Equity shares represent ownership of a person in a company. Any company offering its shares to the public for subscription is required to be listed on the stock exchange and has to comply with the conditions as provided in the SEBI (Issue of Capital and Disclosure Requirements) Regulations, 2018 (commonly known as SEBI (ICDR), Regulations). Listing of securities with stock exchange is a matter of great importance for companies and investors because this provides the liquidity to the sec\n\n*Source: NISM Series-X-B_Investment Adviser Level 2.pdf (Page 226)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_400_400",
    "question": "Explain Central Government as covered in NISM Series-X-B_Investment Adviser Level 2 (Page 227).",
    "answer": "### Central Government\n\n226 Central Government. STT collected during a calendar month is required to be paid to the Central Government by 7th day of the month immediately following the said calendar month. Stamp Duty Stamp duty is levied for transferring shares and securities from one person to another. Stamp duty is levied by States, thus, the rate of duty varies from state to state. However, with effect from April 1, 2020, stamp duty are levied at unified rates across India in respect of listed securities. The same rate applies even in case of off-market transactions. Exchange Charges This charge is levied by the stock exchanges of India. Transaction charges are levied on both sides of the trading and are same for both intraday and delivery. SEBI Turnover Charges Securities Exchange Board of India (SEBI) is the security market regulator, which forms rules and regulations for the stock exchanges. Turnover charge of Rs. 10 per crore is levied by SEBI for regulating the markets. This charge is levied on both s\n\n*Source: NISM Series-X-B_Investment Adviser Level 2.pdf (Page 227)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_401_401",
    "question": "Explain Tax on long-term capital gains as per section 112A Earlier th as covered in NISM Series-X-B_Investment Adviser Level 2 (Page 230).",
    "answer": "### Tax on long-term capital gains as per section 112A Earlier th\n\n229 11.2.4 Tax on long-term capital gains as per section 112A Earlier the long-term capital gains arising from the sale of listed equity shares were exempt under section 10(38) of the Income Tax Act. In Finance Act, 2018, the long-term capital gains arising from the sale of listed equity shares were made taxable. Such long-term capital gain is chargeable to tax at different rates depending upon the year of acquisition and the payment of STT. Rate of tax As per the Finance Act 2024, where the total income of the assessee includes long-term capital gain arising from transfer of listed equity shares, no tax shall be charged on such long-term capital gain if the aggregate amount of such gain during the year is upto Rs. 1,25,000. If the amount of capital gain exceeds Rs. 1,25,000 then the excess amount shall be chargeable to tax at concessional rate of 12.50% (plus applicable surcharge and cess) under section 112A of the Income Tax Act. However, this section applies only when securities tra\n\n*Source: NISM Series-X-B_Investment Adviser Level 2.pdf (Page 230)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_402_402",
    "question": "Explain Half Yearly Disclosures as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 221).",
    "answer": "### Half Yearly Disclosures\n\n221 Half Yearly Disclosures (unaudited financial results) by mutual fund and an AMC on their website Within 1 month from the close of each half year (i.e., 31st Mar and 30th Sep) [this is applicable for schemes other than debt and money market schemes] In order to further enhance transparency, it is now decided that the details of debt and money market securities transacted (including inter scheme transfers) in its scheme’s portfolio shall be disclosed on daily basis with a time lag of 15 days93 A Consolidated Account Statement (CAS) by post/email. CAS for each calendar month: As per the timeline specified by SEBI from time to time94 CAS for half year: As per the timeline specified by SEBI from time to time. Unit certificate To be issued within 5 working days of the receipt of request for the certificate. For close ended schemes, units in demat form to be issued to unitholders within 2 working days of the receipt of the request from unitholders. Statement of Account in case of SIP/ STP\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 221)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_403_403",
    "question": "Explain Online access to information on investments, including a cons as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 222).",
    "answer": "### Online access to information on investments, including a cons\n\n222 are as follows:  Online access to information on investments, including a consolidated view of various folios that relate to different family members.  Sharing of information on portfolio valuation, income booked, returns earned, capital gains workings for income tax purposes etc. 9.16 Unclaimed Assets In line with its core mandate of investor protection and safeguarding investor interests, SEBI has directed its efforts towards minimizing the creation of unclaimed assets in the securities market. To address this issue in the Indian securities market, SEBI has implemented several measures, including: a) Stipulation of norms for inactive / dormant accounts and folios, b) Mandating furnishing of contact and bank details by investors, c) Mandating investors to either provide nomination or expressly opt-out from making a nomination, d) Simplification of norms for transmission, e) Centralized mechanism for reporting demise of investor. In line with the above, the RTAs have developed a \n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 222)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_404_404",
    "question": "Explain AMCs, the two QRTAs, AMFI and SEBI as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 223).",
    "answer": "### AMCs, the two QRTAs, AMFI and SEBI\n\n223 the AMCs, the two QRTAs, AMFI and SEBI. Another measure to reduce unidentified unclaimed assets is to harness the power of the digital infrastructure: both publicly available DigiLocker and infrastructure of the SEBI registered KRAs. DigiLocker is a digital document wallet of the Government of India facilitating the citizens in obtaining and storing documents like Aadhar, PAN, driving licence, death certificate, etc. Government of India has stipulated those institutions delivering citizen services shall integrate their system with DigiLocker. Bank account statements, insurance policies and statements of NPS are already available in the DigiLocker. The inclusion of mutual fund and demat holding statements within DigiLocker can make available the entire financial holdings of individuals in a single account. DigiLocker also provides nomination facility to its users. The nominee or the nominees specified by the user are authorized to access the digital information of the user upon the \n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 223)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_405_405",
    "question": "Explain Chapter 9 as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 224).",
    "answer": "### Chapter 9\n\n224 Chapter 9: Sample Questions 1. What term is used to describe the Net Asset Value (NAV) of the scheme after the dividend is paid out (Remember the NAV would have dropped to the extent of the dividend paid)? a. Ex-Dividend NAV b. Cum-Dividend NAV c. Lower NAV d. Dividend NAV 2. At what price are the bonus units issued to the unitholder? a. The price is decided by the AMC in consultation with the trustees b. The bonus units are allotted free of cost c. At the prevailing NAV d. At the prevailing NAV divided by the bonus ratio 3. Which of the following statements is True? a. Hindu Undivided Families (HUFs) are not allowed to invest in mutual fund schemes b. Minors cannot invest in mutual fund schemes c. Foreign investors can invest in Indian mutual fund schemes, provided they have completed the Know-Your-Client (KYC) formalities 4. Whose KYC needs to be completed in case of an application by a minor? a. The minor b. The guardian c. Any family member of the minor d. No KYC is required in\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 224)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_406_406",
    "question": "Explain CHAPTER 10 as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 226).",
    "answer": "### CHAPTER 10\n\n226 CHAPTER 10: RISK, RETURN AND PERFORMANCE OF FUNDS 10.1 General and Specific Risk Factors Chapter 1 covered various asset categories and the risks associated with those. This chapter would go deeper in understanding the risks involved in investing with mutual funds. The risk would be categorized between standard/general risks and those specific to individual asset categories. Investment, per se, involves taking and managing various risks. In such a case, it is important to understand which risks one is exposed to and how to manage those risks. It is also important for one to decide which risks one needs to take and for what purpose. When the investor chooses to invest through mutual funds, the fund manager manages some part of the risks, whereas some of the others are controlled due to the structure of mutual funds. And still, some risks remain to be managed by the investor separately. The Scheme Information Document (SID) highlights two broad categories of risks, (1) standard risk \n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 226)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_407_407",
    "question": "Explain As the price as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 227).",
    "answer": "### As the price\n\n227 settlement risk, liquidity risk, default risk, including the possible loss of principal.  As the price/value/interest rates of the securities in which the scheme invests fluctuates, the value of an investment in the scheme may increase or decrease. In addition to the factors that affect the value of individual investments in the Scheme, the NAV of the Scheme can be expected to fluctuate with movements in the broader equity and bond markets and may be influenced by factors affecting capital and money markets in general, such as, but not limited to, changes in interest rates, currency exchange rates, changes in governmental policies, taxation, political, economic or other developments and increased volatility in the stock and bond markets.  Past performance of the Sponsor/AMC/Mutual Fund does not guarantee the future performance of the Scheme.  The name of the Scheme does not in any manner indicate either the quality of the Scheme or its future prospects and returns.  The Sponsor\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 227)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_408_408",
    "question": "Explain For example, an investor who has been accumulating funds in a as covered in NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026 (Page 221).",
    "answer": "### For example, an investor who has been accumulating funds in a\n\n221 which units are redeemed is called the source scheme and the scheme into which investments are made is called the target scheme. For example, an investor who has been accumulating funds in an equity fund may decide to transfer it over a period of time to a less risky fund such as a short-term debt fund as the time to use the corpus comes near. Instead if the units were redeemed at one point, there is a risk of the NAV being low at that point in time and the resultant fall in the value of the corpus. The folio under which the investment in the target scheme will be made will be the same folio from which the redemption is done from the source scheme. 11.9.4 Dividend Transfer Plan (DTP) The Income Distribution cum Capital Withdrawal (Dividend) Transfer Plan (DTP) involves an investment in a particular scheme in the Income Distribution cum Capital Withdrawal option. When the fund declares a dividend, then this amount is transferred to a target fund. The initial investment in the origin\n\n*Source: NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026.pdf (Page 221)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_409_409",
    "question": "Explain CHAPTER 12 as covered in NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026 (Page 225).",
    "answer": "### CHAPTER 12\n\n225 CHAPTER 12: PORTFOLIO MANAGER 12.1 Overview of portfolio managers in India Risk and return are the two important aspects of financial investment. Portfolio management involves selecting and managing a basket of assets that minimizes risk, while maximizing return on investments. A portfolio manager plays a pivotal role in designing customized investment solutions for the clients. A portfolio manager is a body corporate which, pursuant to a contract or arrangement with a client, advises or directs or undertakes on behalf of the client (discretionary portfolio manager or otherwise), the management or administration of a portfolio of securities or the client’s funds. Portfolio managers are registered and regulated under SEBI (Portfolio Managers) Regulations, 2020. According to SEBI guidelines PMS can be offered only by SEBI registered entities. January 1993, marked the beginning of Portfolio Management Service when SEBI issued Securities and Exchange Board of India (Portfolio Managers)\n\n*Source: NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026.pdf (Page 225)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_410_410",
    "question": "Explain Equity based PMS 2 as covered in NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026 (Page 226).",
    "answer": "### Equity based PMS 2\n\n226 1. Equity based PMS 2. Fixed Income based PMS 3. Commodity PMS 4. Mutual Fund PMS 5. Multi Asset based PMS Portfolio managers may classify their clients on the basis of their net-worth. Another way which also finds mention in the regulation also is on the basis of the services provided by the portfolio managers. The following are the types of portfolio management services: 12.2.1 Discretionary services As per SEBI’s portfolio managers’ regulation “discretionary portfolio manager” means a portfolio manager who under a contract relating to portfolio management, exercises or may exercise, any degree of discretion as to the investment of funds or management of the portfolio of securities of the client, as the case may be. In other words, discretionary portfolio manager individually and independently manages the funds of each investor as per the contract. This could be based on an existing investment approach or strategy which the portfolio manager is offering or can be customized based\n\n*Source: NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026.pdf (Page 226)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_411_411",
    "question": "Explain Registration requirements of a Portfolio Manager To act as a as covered in NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026 (Page 227).",
    "answer": "### Registration requirements of a Portfolio Manager To act as a\n\n227 12.4 Registration requirements of a Portfolio Manager To act as a portfolio manager, obtaining certificate of registration from SEBI under the Portfolio Managers regulations is a mandatory requirement. The application for obtaining the certificate needs to be made to the Securities and Exchange Board of India along with non-refundable fee. The application needs to be made in Form A of Schedule I. Form A is a very detailed form. It requires mainly the following information. 1) Particulars of the applicant (Name, PAN, Address) 2) Organization Structure 3) Infrastructural Facilities 4) Business Plan (for three years) 5) Financial Information (Capital structure, net-worth, deployment of resources, major sources of income etc.) 6) Other Information (Settled and pending disputes, membership with stock exchanges etc.) 7) Business Information (type of activity carried on, facilities for making decision on portfolio investment, risk profiling procedure, details of grievance redressal and di\n\n*Source: NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026.pdf (Page 227)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_412_412",
    "question": "Explain In addition to the Principal Officer and Compliance Officer, as covered in NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026 (Page 228).",
    "answer": "### In addition to the Principal Officer and Compliance Officer,\n\n228 5. In addition to the Principal Officer and Compliance Officer, the applicant has in its employment at least one person who has a graduation from a university or an institution recognized by the Central Government or any State Government or a foreign university; and an experience of at least two years in related activities in the securities market including in a portfolio manager, stock broker, investment advisor or as a fund manager: 6. Any disciplinary action has been taken by the regulator against a person directly or indirectly connected with the applicant 7. The applicant fulfils the net worth requirement (five crore rupees) 8. The applicant, its director or partner, principal officer, compliance officer or the employee is involved in any litigation connected with the securities market that has an adverse bearing on the business of the applicant; 9. The applicant, its director or partner, principal officer, compliance officer or the employee has at any time been convicted for \n\n*Source: NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026.pdf (Page 228)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_413_413",
    "question": "Explain There are targets that are set and decided upon when the PMS as covered in NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026 (Page 230).",
    "answer": "### There are targets that are set and decided upon when the PMS\n\n230 to give a better performance. There are targets that are set and decided upon when the PMS agreement is signed. If these are met then a certain percentage of the profits could be taken by the PMS fund manager as additional fees. These become the cost for the investor and they need to be aware of how much they are actually paying at the end of the day because the performance linked costs can turn out to be quite high. High watermark principle The PMS usually collects a percentage of the assets as a fee so the calculation for this purpose becomes important. High watermark is usually the corpus investment value or the NAV at which fees have been paid historically. The PMS should not be collecting fees for some recent poor performance and this is where the high watermark principle comes in. According to this principle once the fees are calculated on a specific level of assets then the next payment would only come about when the previous higher level is passed. For example, if there are\n\n*Source: NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026.pdf (Page 230)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_414_414",
    "question": "Explain CHAPTER 12 as covered in NISM-Series-XV-Research Analyst Workbook - September 2026 (Page 228).",
    "answer": "### CHAPTER 12\n\n228 CHAPTER 12: FUNDAMENTALS OF RISK AND RETURN 12.1 Concept of Return of Investment and Return on Investment Investment means putting up capital in an identified investment product to earn returns from it. The investor expects two things from the investment: to earn a return and, more importantly to get back the capital invested. The preservation or safety of the capital invested is as important a parameter in evaluating an investment as is the return that it is expected to provide. The return from an investment needs to be evaluated in terms of the level of the return, the volatility in the return and the nature of return: periodic or capital appreciation. The return that an investment generates in money terms is not a correct representation of its level of return. The return must be seen in conjunction with the capital invested to earn it. Return on Capital/investment (ROI) is the comparison of returns with the investment and can be defined for single period as: Return on investment\n\n*Source: NISM-Series-XV-Research Analyst Workbook - September 2026.pdf (Page 228)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_415_415",
    "question": "Explain The acquisition is done through a preferential issue to which as covered in NISM Series-X-B_Investment Adviser Level 2 (Page 231).",
    "answer": "### The acquisition is done through a preferential issue to which\n\n230 e) The acquisition is done through a preferential issue to which SEBI (Issue of Capital and Disclosure Requirements) Regulations does not apply; f) The acquisition is done through an issue of share by a company; g) The acquisition of shares is made by the scheduled banks, reconstruction or securitisation companies or public financial institutions during their ordinary course of business; h) The acquisition is done under the ESOP or ESPS scheme framed under SEBI (Employee Stock Option Scheme and Employee Stock Purchase Scheme) Guidelines, 1999 i) The acquisition of shares is made as per SEBI (Substantial Acquisition of Shares and Takeovers) Regulation, 2011; j) The acquisition is made from the Government; and k) The acquisition is made by mode of transfer referred to in Section 47 or Section 50B or Section 45(3) or Section 45(4) of the Income Tax Act, if the previous owner or transferor of such shares has acquired shares by any of the modes given in this list. Cost of acquisition of\n\n*Source: NISM Series-X-B_Investment Adviser Level 2.pdf (Page 231)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_416_416",
    "question": "Explain Listed shares 12 months Long term capital gains as covered in NISM Series-X-B_Investment Adviser Level 2 (Page 237).",
    "answer": "### Listed shares 12 months Long term capital gains\n\n236 Listed shares 12 months Long term capital gains: 12.50% Short term capital gains: applicable rates Unlisted shares 24 months Long term capital gains: 12.50% Short term capital gains: applicable rates Example 5: Mr. X (resident in India) acquired 1,000 preference shares of ABC Ltd. at Rs. 105 each on 01-07-2018. The shares are listed on a stock exchange. He transferred such shares on 25-07-2024 at Rs. 120 per share. Compute the amount of capital gain chargeable to tax in hands of Mr. X. Answer: As the preference shares are listed on a stock exchange and transferred by Mr. X after holding for more than 12 months, the gain arising from transfer shall be treated as long-term capital gain and will be taxed at 12.50%. The computation of capital gain shall be as follows: Particulars Calculation Full Value of Consideration [A] Rs. 1,20,000 (1,000 shares * Rs. 120) Cost of Acquisition [B] Rs. 1,05,000 (1,000 shares * Rs. 105) Indexed Cost of Acquisition [B] - Capital gain/loss [A-B] Rs. 15,\n\n*Source: NISM Series-X-B_Investment Adviser Level 2.pdf (Page 237)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_417_417",
    "question": "Explain The transfer of share warrants to another person shall be tre as covered in NISM Series-X-B_Investment Adviser Level 2 (Page 240).",
    "answer": "### The transfer of share warrants to another person shall be tre\n\n239 The transfer of share warrants to another person shall be treated as a transfer of a capital asset. The resultant capital gains arising from such transfer will be short term as the warrants have been held for less than 12 months. The computation of short-term capital gain arising on transfer of share warrants shall be computed as follows: Particulars Amount Period of Holding 7 -8 months Full Value of Consideration (sale price of share warrants) Rs. 75,00,000 (100,000 warrants * Rs. 75) Less: Cost of Acquisition (i.e., upfront payment made for share warrants) 50,00,000 Short-term capital gain 25,00,000 Tax rate Normal Slab Rate 11.6 Tax Treatment of Mutual Funds Mutual funds are the funds which collect money from the investor and invest the same in the capital market for their benefit. Mutual funds invest in a variety of instruments such as equity, debt, bonds, etc. Investments of a mutual fund are managed by the Asset Management Company through fund managers. All the mutual funds a\n\n*Source: NISM Series-X-B_Investment Adviser Level 2.pdf (Page 240)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_418_418",
    "question": "Explain Risk associated with Derivatives The mutual fund schemes may as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 231).",
    "answer": "### Risk associated with Derivatives The mutual fund schemes may\n\n231 and have a material bearing on their ability to declare and pay dividend, the performance of the schemes may be adversely affected due to such factors. Risk associated with Derivatives The mutual fund schemes may invest in derivative products in accordance with and to the extent permitted under the SEBI MF Regulations and by RBI. Derivative products are specialized instruments that require investment techniques and risk analysis different from those associated with stocks and bonds. The use of a derivative requires an understanding not only of the underlying instrument but of the derivative itself. Trading in derivatives carries a high degree of risk although they are traded at a relatively small amount of margin which provides the possibility of great profit or loss in comparison with the principal investment amount. Thus, derivatives are highly leveraged instruments. Even a small price movement in the underlying security could have an impact on their value and consequently, on th\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 231)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_419_419",
    "question": "Explain Identification and execution of the strategies to be pursued as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 232).",
    "answer": "### Identification and execution of the strategies to be pursued\n\n232 which may not be available at all times. Identification and execution of the strategies to be pursued by the fund manager(s) involve uncertainty and decision of fund manager(s) may not always be profitable. No assurance can be given that the fund manager(s) will be able to identify or execute such strategies.  There are certain additional risks involved with use of fixed income derivatives such as interest rate risk, and liquidity risk. Risks related to debt funds Reinvestment Risk: Investments in fixed income securities carry re-investment risk as interest rates prevailing on the coupon payment or maturity dates may differ from the original coupon of the bond. Rating Migration Risk: Fixed income securities are exposed to rating migration risk, which could impact the price on account of change in the credit rating. For example: One notch downgrade of a AAA rated issuer to AA+ will have an adverse impact on the price of the security and vice-versa for an upgrade of an AA+ issuer. T\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 232)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_420_420",
    "question": "Explain Risk associated with floating rate securities Spread Risk as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 233).",
    "answer": "### Risk associated with floating rate securities Spread Risk\n\n233 Risk associated with floating rate securities Spread Risk: In a floating rate security the coupon is expressed in terms of a spread or mark up over the benchmark rate. In the life of the security this spread may move adversely leading to loss in value of the portfolio. The yield of the underlying benchmark might not change, but the spread of the security over the underlying benchmark might increase leading to loss in value of the security. Basis Risk: The underlying benchmark of a floating rate security or a swap might become less active or may cease to exist and thus may not be able to capture the exact interest rate movements, leading to loss of value of the portfolio. Risk factors associated with repo transactions in Corporate Bonds The Scheme may be exposed to counter party risk in case of repo lending transactions in the event of the counterparty failing to honour the repurchase agreement. However, in repo transactions, the collateral may be sold and a loss is realized only if\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 233)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_421_421",
    "question": "Explain Hence, the systematic risk is also called the market risk as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 239).",
    "answer": "### Hence, the systematic risk is also called the market risk\n\n239 example, a labour strike in a manufacturing plant is a company specific risk, whereas rise in inflation in the economy is a systematic risk that impacts all the businesses within the country. Hence, the systematic risk is also called the market risk. The company specific risks can be reduced through diversification across diverse set of companies. However, the systematic risks cannot be reduced through such diversification. Since the unsystematic risk can be reduced through diversification, it is also called the diversifiable risk. On the other hand, the systematic risk is known as non-diversifiable risk. Fund managers cannot reduce the systematic risk except by staying out of the market. Thus, some fund managers may tactically move between equity and cash depending on their view on the broader market. However, SEBI regulations impose certain limits on the permissible cash allocation in various scheme categories. The fund manager would need to operate within that and to that extent\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 239)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_422_422",
    "question": "Explain Is it possible to manage some of the risks as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 240).",
    "answer": "### Is it possible to manage some of the risks\n\n240 to this risk as the investments made by the fund may default on their commitments. Is it possible to manage some of the risks? Is it possible to avoid some? Well, diversification is a proven strategy that can be used as protection against credit risk. A diversified mutual fund, as the name suggests, automatically offers diversification. However, the one risk that a mutual fund portfolio cannot do anything about is the risk of market-wide price fluctuations. If the fund invests in a market where prices fluctuate a lot, the NAV of the fund is likely to witness huge fluctuations (e.g., growth funds investing in equity market); however, if it invests in a market where prices do not fluctuate, the NAV of the fund would be quite stable (e.g., overnight funds. This shall be discussed later. When we talk about price fluctuations, it is important to separate the market price fluctuation from fluctuation in the price of the individual securities. There are certain factors that influence the \n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 240)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_423_423",
    "question": "Explain SEBI requirements on performance disclosure The Portfolio Man as covered in NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026 (Page 232).",
    "answer": "### SEBI requirements on performance disclosure The Portfolio Man\n\n232 12.8 SEBI requirements on performance disclosure The Portfolio Manager, before taking up an assignment of management of portfolio on behalf of a client is required to enter into an agreement in writing with the client specifying the details stated in the SEBI (Portfolio Managers Regulations), 2020. The Portfolio Manager is also required to provide the client with a Disclosure Document containing specified particulars. The Disclosure Document is required to include, inter alia, the quantum and manner of payment of fees payable to the client for each activity for which service is rendered, portfolio risks specific to each investment approach, disclosures with respect to related parties as required under Accounting Standards issued by Institute of Chartered Accounts of India etc. This document is required to be made available on the website of the portfolio manager as well as filed with the SEBI. The portfolio manager shall report its performance uniformly in the disclosures to the SE\n\n*Source: NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026.pdf (Page 232)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_424_424",
    "question": "Explain CHAPTER 13 as covered in NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026 (Page 233).",
    "answer": "### CHAPTER 13\n\n233 CHAPTER 13: OVERVIEW OF ALTERNATIVE INVESTMENT FUNDS (AIFs) 13.1 Introduction to Alternative Investments Globally the alternative investment industry has evolved over time, hence there is no uniform classification or limitation as to what constitutes such assets. Alternative investments are therefore defined generally by several sources as investments other than traditional investments. Traditional investments14 (as distinguished from savings in bank deposits, government schemes, ornamental gold and residential property for living purposes) are confined to the domain of financial securities such as stocks and bonds from primary and secondary capital market, purchase of general categories of mutual fund units and Exchange Traded Funds (ETFs). Traditional investments cater to general investors who seek investment options which provide better returns than mere savings schemes. Alternative investments have evolved over time to cater to the requirements of sophisticated investors such a\n\n*Source: NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026.pdf (Page 233)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_425_425",
    "question": "Explain Internationally, the investors in an AIF are primarily large as covered in NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026 (Page 234).",
    "answer": "### Internationally, the investors in an AIF are primarily large\n\n234 investments is ‘illiquidity’, i.e. they are not readily convertible into cash as they are either off- market investments or because they are complex structures that do not have a ready market. Internationally, the investors in an AIF are primarily large institutional funds such as pension funds, investment funds, insurance companies, endowment funds, investment banks, family offices and HNIs, fund of funds and AIF managers themselves. All these investors have large pools of funds managed by fund managers who would be seeking varied investment options beyond traditional investments. AIFs cater to the needs of such investors through alternative asset classes. 13.2 Evolution and Growth of AIFs in India The evolution of alternative investments in India began with venture capital financing in the 1980s, driven by state-level industrial development corporations, financial institutions, and PSU banks. The late emergence of venture capital was tied to market conditions and ownership patter\n\n*Source: NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026.pdf (Page 234)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_426_426",
    "question": "Explain HNIs who can understand the nuances of higher risk taking and as covered in NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026 (Page 235).",
    "answer": "### HNIs who can understand the nuances of higher risk taking and\n\n235 and HNIs who can understand the nuances of higher risk taking and complex investment arrangements. Investment in AIF Investment in all categories of Alternative Investment Funds shall be subject to the following conditions: (a) the Alternative Investment Fund may raise funds from any investor whether Indian, foreign or non-resident Indians by way of issue of units; (b) each scheme of the Alternative Investment Fund shall have corpus of at least Rs.20 crores. (c) the Alternative Investment Fund shall not accept from an investor, an investment of value less than Rs. 1 crore. Provided that in case of investors who are employees or directors of the Alternative Investment Fund or employees or directors of the Manager, the minimum value of investment shall be Rs. 25 lakh. (d) the Manager or Sponsor shall have a continuing interest in the Alternative Investment Fund of not less than two and half percent of the corpus or Rs.5 crore, whichever is lower, in the form of investment in the Alte\n\n*Source: NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026.pdf (Page 235)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_427_427",
    "question": "Explain Annual Income as covered in NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026 (Page 236).",
    "answer": "### Annual Income\n\n236 Annual Income >= INR 1 Crore+ *Net Worth >= INR 5 Crore, out of which at least INR 2.5 Crore is in the form of financial assets; Partnership Firms set up under the Indian Partnership Act, 1932 in which each partner independently meets the criteria for accreditation. Trusts (other than family trusts) with net worth greater than or equal to INR 50 Crore. Body Corporates with net worth greater than or equal to INR 50 Crore. Listing of AIF Units of close ended Alternative Investment Fund may be listed on stock exchange subject to a minimum tradable lot of one crore rupees. Listing of Alternative Investment Fund units shall be permitted only after final close of the fund or scheme. Investment conditions: Investments by all categories of Alternative Investment Funds shall be subject to certain conditions, some of these are stated below. (a) Alternative Investment Fund may invest in securities of companies incorporated outside India subject to such conditions or guidelines that may be sti\n\n*Source: NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026.pdf (Page 236)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_428_428",
    "question": "Explain Categories of AIFs and their comparison All the types of fund as covered in NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026 (Page 237).",
    "answer": "### Categories of AIFs and their comparison All the types of fund\n\n237 13.4 Categories of AIFs and their comparison All the types of funds that have been described above are divided into three categories under the SEBI AIF Regulations for the purposes of registration and other operational requirements. These categories are mentioned below. Category I AIF – is an AIF that invests in start-up or early-stage ventures or social ventures or SMEs or infrastructure or other sectors or areas which the government or regulators consider as socially or economically desirable and shall include venture capital funds, SME Funds, social venture funds, infrastructure funds, special situation funds and such other AIFs as may be specified under the Regulations from time to time. Other funds that are considered economically beneficial and are provided special incentives by the government or any regulator are also considered as part of this Category. Category II AIF – is an AIF that does not fall in Category I and III and which does not undertake leverage or borrowing ot\n\n*Source: NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026.pdf (Page 237)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_429_429",
    "question": "Explain Angel Fund Angel Fund means as covered in NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026 (Page 238).",
    "answer": "### Angel Fund Angel Fund means\n\n238 13.4.2 Angel Fund Angel Fund means “a sub-category of Venture Capital Fund under Category I Alternative Investment Fund that raises funds from angel investors and invests in accordance with the SEBI AIF Regulations”. Angel Investor means any person who proposes to invest in an angel fund and satisfies one of the following conditions, namely, - (a) an individual investor who has net tangible assets of at least INR 2 crore excluding value of his principal residence, and who has early stage investment experience, or has experience as a serial entrepreneur or is a senior management professional with at least ten years of experience, (b) a body corporate with a net worth of at least INR 10 crore or (c) a registered AIF under these regulations or a VCF registered under the erstwhile SEBI (Venture Capital Funds) Regulations 1996. 13.4.3 Private Equity Fund (PE) PE Fund means “an AIF which invests primarily in equity or equity linked instruments or partnership interests of investee compani\n\n*Source: NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026.pdf (Page 238)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_430_430",
    "question": "Explain In practice, when interest rate goes up, there is lesser borr as covered in NISM-Series-XV-Research Analyst Workbook - September 2026 (Page 234).",
    "answer": "### In practice, when interest rate goes up, there is lesser borr\n\n234 interest rate increases equity market should under perform. In practice, when interest rate goes up, there is lesser borrowings or the cost of borrowing increases. Due to lesser borrowing, there is lesser capex and due to lesser capex, there is less addition to revenue and also to profits. In the same manner, when the borrowing costs increase, the profits would decline. Whatever is the channel, the cashflows to equity investors decrease. This in turn reduces demand for equity and pushes the price down. Business Risk: Business risk is the risk inherent in the operations of a company. It is usually measured in finance as the standard deviation of EBIT or EBITDA. Any factor that creates volatility of operating income, is considered to be business risk. Business risk is a manifestation of many other risks like commodity risk (fluctuations in cost of raw materials), Operations risk (Unexpected changes in employee costs due to attrition and retraining), Competition Risk, (due to introduc\n\n*Source: NISM-Series-XV-Research Analyst Workbook - September 2026.pdf (Page 234)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_431_431",
    "question": "Explain Therefore, Risk can be measured only when we understand the c as covered in NISM-Series-XV-Research Analyst Workbook - September 2026 (Page 238).",
    "answer": "### Therefore, Risk can be measured only when we understand the c\n\n238 Risk. Therefore, Risk can be measured only when we understand the causal factors and how does that manifest on specific target variables. So summarising, research proves uncertainty to understand the causal factors, then after a good amount of understanding about the factor’s behaviour, it is termed risk. When any facet of business (value of asset, liability, revenue, expenses or profits) or investment (returns and value appreciation) is sensitive to a particular risk causing factor, then one suffers the negative effects of risk. (i) Statistical Measure of Risk: A very common way to define risk in investments is using variability of returns around the mean returns. This is calculated as standard deviation of the return of the assets. It is calculated as follows, when you select some observations of returns as a sample and estimate the standard deviation on that basis: 𝑠 = √(𝑋 − 𝑋̅)2 𝑛 − 1 Where 𝑋̅ refers to the average rate of returns of the asset and n represents the numbers of ob\n\n*Source: NISM-Series-XV-Research Analyst Workbook - September 2026.pdf (Page 238)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_432_432",
    "question": "Explain A Beta of 1 indicates that the security as covered in NISM-Series-XV-Research Analyst Workbook - September 2026 (Page 239).",
    "answer": "### A Beta of 1 indicates that the security\n\n239 A Beta of 1 indicates that the security's return will 1 time the percentage change in the Index or market return. Say for instance if the market return is 10%, then the security’s return would be 1 times 10% = 10%. Beta of less than 1 means that the security will be less volatile than the market. And, beta of greater than 1 indicates that the security's price will be more volatile than the market. Say for instance, if a stock's beta is 1.2, then for a 15% increase in return of the market, the security’s return would increase by 1.2 * 15% = 18%. Beta is used in the capital asset pricing model (CAPM), a model that calculates the expected return of an asset based on its beta and expected excess market returns over the risk-free rate. However, many value investors don’t pay any attention to Beta. For instance, Seth Klarman of the Baupost Group, a value investor wrote: \"I find it preposterous that a single number reflecting past price fluctuations could be thought to completely describe\n\n*Source: NISM-Series-XV-Research Analyst Workbook - September 2026.pdf (Page 239)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_433_433",
    "question": "Explain Typically, scenario analysis can also be performed taking a b as covered in NISM-Series-XV-Research Analyst Workbook - September 2026 (Page 240).",
    "answer": "### Typically, scenario analysis can also be performed taking a b\n\n240 impact on the final valuation. Typically, scenario analysis can also be performed taking a best case and worst-case scenario, along with the most likely scenario. 12.7 Concept of Margin of Safety Margin of Safety is the term popularized by Mr. Benjamin Graham (known as \"the father of value investing\") and his followers, most notably Mr. Warren Buffett. In simple words, margin of safety refers to the difference between value and prices, when securities are bought at a price significantly below their intrinsic value. Higher the difference between value and price (i.e., value higher than price), higher the margin of safety. While Margin of safety allows an investment to be made with minimal downside risk, it doesn't guarantee a successful investment. However, it does provide room for error/cushion against an analyst's judgment on valuation of securities. Determining a company's \"true\" worth (its intrinsic value) is anyway highly subjective. There is no universal standard to determine \n\n*Source: NISM-Series-XV-Research Analyst Workbook - September 2026.pdf (Page 240)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_434_434",
    "question": "Explain In the case of derivatives, the transactions are ultimately s as covered in NISM Series-X-B_Investment Adviser Level 2 (Page 246).",
    "answer": "### In the case of derivatives, the transactions are ultimately s\n\n245 In the case of derivatives, the transactions are ultimately settled without the actual delivery of underlying security or index. These derivative transactions are not treated as speculative if transactions are carried in a recognised stock exchange through a stock-broker or such other intermediary registered with SEBI. Further, the contract note issued by such broker or intermediary to the client should indicate the unique client identity number and PAN of the client and should be time-stamped. 11.7.1 Types of Derivative Contracts Commonly used derivatives are Futures, Options, Forwards and Swaps. These are briefly defined below: Futures Contract A ‘futures contract’ is a contract for buying or selling underlying security or index or commodity, on a future date, at a price specified today, and entered into through a formal mechanism on an exchange. The terms of the contract are specified by the exchange. Futures Contract or ‘futures’ are standardized and traded on a futures exchang\n\n*Source: NISM Series-X-B_Investment Adviser Level 2.pdf (Page 246)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_435_435",
    "question": "Explain The market will now be prepared to accept a lower credit spre as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 247).",
    "answer": "### The market will now be prepared to accept a lower credit spre\n\n247 rating improves. The market will now be prepared to accept a lower credit spread. Correspondingly, the value of the debt security will increase in the market. The investment objective of a debt will define whether the focus of the fund manager will be on earning interest income (Accrual) or on appreciation or gains in the value of the securities held. A money market or liquid fund, an Ultra short-term debt fund or a Floating rate fund will focus only on accrual or interest income. The portfolio will hold only securities with short- term maturities which have low modified duration so that there is no risk of volatility in the values of securities held. A fund that seeks to earn a combination of coupon income and gains in the value of the securities will hold a portfolio of both short-term maturities and long-term securities. Higher the proportion of long-term securities in the portfolio, greater will be the volatility in the returns of the fund since the securities with higher durat\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 247)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_436_436",
    "question": "Explain As the economy improves, real estate prices also tend to keep as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 249).",
    "answer": "### As the economy improves, real estate prices also tend to keep\n\n249 postpone real estate purchases and consequently, real estate prices weaken. As the economy improves, real estate prices also tend to keep pace. Infrastructure development Whenever infrastructure in an area improves, real estate values increase. Interest Rates When money is cheap and easily available, more people buy real estate. This pushes up real estate prices. Rise in interest rates therefore softens the real estate market. The behaviour of real estate is also a function of the nature of real estate viz. residential or commercial; industrial, infrastructural, warehouse, hotel or retail. Similarly, a lot of innovation is possible in structuring the real estate exposure. Real estate analysts are experts in assessing the future price direction of different kinds of real estate, and structuring exposure to them. The composition of the portfolio is the most important driver of returns in a scheme. The factors that drive the return of some of the asset classes are discussed above. The\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 249)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_437_437",
    "question": "Explain Simple Return Suppose you invested in a scheme at a NAV of Rs as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 250).",
    "answer": "### Simple Return Suppose you invested in a scheme at a NAV of Rs\n\n250 10.4.1 Simple Return Suppose you invested in a scheme at a NAV of Rs. 12. Later, you found that the NAV has grown to Rs. 15. How much is your return? The Simple Return can be calculated with the following formula: i.e., 25 percent Thus, simple return is simply the change in the value of an investment over a period of time. 10.4.2 Annualized Return Two investment options have indicated their returns since inception as 5 percent and 3 percent respectively. If the first investment was in existence for 6 months, and the second for 4 months, then the two returns are obviously not comparable. Annualisation helps us compare the returns of two different time periods. The Annualized Return can be calculated as: 10.4.3 Compounded Return If the two investment options mentioned above were in existence for 6 years and 4 years respectively, then it is not possible to calculate the annualised return using the above formula as it does not consider the effect of compounding. What is compounding? Su\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 250)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_438_438",
    "question": "Explain Calculating risk adjusted returns as covered in NISM-Series-XV-Research Analyst Workbook - September 2026 (Page 241).",
    "answer": "### Calculating risk adjusted returns\n\n241 12.9 Calculating risk adjusted returns: In general, high risk investment strategy would produce higher returns. Therefore, when comparing two investment portfolio or strategy, it may not be appropriate to compare their absolute returns as a high-risk strategy is likely to produce higher returns in the long run but it will also be more volatile during this period of holding. Therefore, it is appropriate to use certain risk adjusted return measures so that the returns are comparable. Some of these risks adjusted measures are as follows. Jensen’s Alpha Jensen’s Alpha factors the systematic risk using equity beta. It is measured as the excess return earned by a portfolio over and above the expected rate of return calculated using CAPM. It is calculated as follows: Jensen’s Alpha = Return on portfolio – (Risk free rate + 𝛽 * market risk premium) Higher the Jensen’s Alpha, the better it is. Sharpe Ratio Sharpe ratio measures the risk premium earned per unit of standard deviation. The ris\n\n*Source: NISM-Series-XV-Research Analyst Workbook - September 2026.pdf (Page 241)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_439_439",
    "question": "Explain Sample Questions 1 as covered in NISM-Series-XV-Research Analyst Workbook - September 2026 (Page 246).",
    "answer": "### Sample Questions 1\n\n246 Sample Questions 1. Callability feature in bonds _____. a. Is most prevalent when interest rates are expected to fall b. Favours investors c. Is against the interest of issuers d. Is most prevalent when interest rates are expected to rise 2. ____________ bias can prevent investors from benefiting from market corrections. a. Projection b. Herd Mentality c. Anchoring d. Confirmation 3. The _______refers to the difference between value and prices, when securities are bought at a price significantly below their intrinsic value. a. Margin of safety b. Sensitivity Analysis c. Intrinsic value d. Holding period return 4. _______factors the systematic risk using equity beta. a. Jensen’s Alpha b. Sharpe Ratio c. Treynor Ratio\n\n*Source: NISM-Series-XV-Research Analyst Workbook - September 2026.pdf (Page 246)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_440_440",
    "question": "Explain Company business, peer group analysis, shareholding pattern, as covered in NISM-Series-XV-Research Analyst Workbook - September 2026 (Page 248).",
    "answer": "### Company business, peer group analysis, shareholding pattern,\n\n248 Company business, peer group analysis, shareholding pattern, key strengths, key concerns, industry overview, company fundamentals, key financial indicators and financials. The writing process has to be planned as to how each section will be approached and assign a deadline to each. As there are many reports to be written and the work load shall be high near quarterly results season, it is important to maintain high levels of discipline otherwise the delay can have a cascading effect on the work. Once done with the planning, work should begin on each section. Generally, each organization has a template of its own and therefore working on a pre-defined structure makes the work a little bit easier. Almost all the sections of a research report are fact based and therefore filling them is more of a copy- paste function but certain important sections require understanding of the business and thorough communication with management. Communications excluded from the research report: Researc\n\n*Source: NISM-Series-XV-Research Analyst Workbook - September 2026.pdf (Page 248)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_441_441",
    "question": "Explain Year Opening Balance as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 251).",
    "answer": "### Year Opening Balance\n\n251 Year Opening Balance (Rs) Interest (10 percent on opening balance) Closing Balance (Rs) 1 10,000 1,000 11,000 2 11,000 1,100 12,100 3 12,100 1,210 13,310 Thus, at the end of the 3-year period, your principal of Rs. 10,000 would have grown to Rs. 13,310. If, on the other hand, the bank had calculated interest on simple basis, it would have calculated interest at Rs. 1,000 for each of the 3 years, and given you Rs. 13,000. The difference between Rs 13,310 and Rs 13,000 is the effect of compounding. Longer the period of investment holding, higher would be the difference, if compounding is not considered. Compounded return can be calculated using a formula: (Later Value / Initial Value) ^(1/n) - 1 Where: ‘n’ is the period in years. Thus, if Rs. 1,000 grew to Rs. 4,000 in 2 years, Later Value= Rs 4,000; Initial Value = Rs 1,000; n = 2 years, then the compounded return is given by the formula: Thus, compounded return= ((4000/1000) ^ (1/2))-1 MS Excel will calculate the answer to be 1. Th\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 251)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_442_442",
    "question": "Explain Simple, Annualised and Compounded as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 252).",
    "answer": "### Simple, Annualised and Compounded\n\n252 not been captured in any of the three kinds of returns calculated viz. Simple, Annualised and Compounded. The above three formulae are thus applicable only for growth schemes, or for Income distribution cum capital withdrawal (dividend) scheme that have not paid a dividend during the period for which return is being calculated. Whenever a dividend is paid – and compounding is to be considered - the CAGR technique (or the reinvestment method, as some call it) prescribed by SEBI is used. 10.4.4 Compounded Annual Growth Rate The CAGR calculation is based on an assumption that the dividend would be re-invested in the same scheme at the ex-dividend NAV. The following example will clarify the calculation. You invested Rs. 10,000 in a scheme at Rs. 10 per unit on June 30, 2019 On January 1, 2020, the scheme paid out a dividend of Re. 1 per unit. The ex-dividend NAV was Rs. 12.50. On January 1, 2021, the scheme paid out another dividend of Re. 1 per unit. The ex-dividend NAV was Rs. 15. Le\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 252)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_443_443",
    "question": "Explain The impact of dividend has been captured in the form of incre as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 253).",
    "answer": "### The impact of dividend has been captured in the form of incre\n\n253 The impact of dividend has been captured in the form of increase in the number of units. You now need the time period in years, to compute the compounded returns. The period of June 30, 2019 to January 1, 2021 has 551 days. Dividing by 365, it translates to 1.51 years. Thus, the investment period in years (n) is 1.51 years. Now the compound interest formula can be applied. (Later Value/Initial Value) ^(1/n) - 1 Where ’n’ is the period in years. Here, Rs. 10,000 grew to Rs. 17,280 in 1.51 years, LV = Rs. 17,280; IV = Rs. 10,000; n = 1.51 years. = ((17280/10000) ^ (1/1.51))-1 MS Excel will calculate the answer to be 0.4365. This is equivalent to 0.4365 X 100 i.e., 43.65 percent. Thus, the investment yielded a 43.65 percent CAGR between June 30, 2019 and January 1, 2021. To be noted, this calculation does not take taxation into account. Scheme Returns and Investor Returns The discussion so far focused on scheme returns. Investors might have a return profile that is different, on accou\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 253)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_444_444",
    "question": "Explain In such a case, for the same period investor as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 254).",
    "answer": "### In such a case, for the same period investor\n\n254 a portion of the investment. In such a case, for the same period investor’s returns may be different from the published returns of the scheme. The returns published in a mutual fund advertisement would be without factoring the entry or exit load, as may be applicable. Holding period returns is calculated for a fixed period such as one month, three months, one year, three years or since inception. The return is calculated using CAGR if the holding period is over one year and simple absolute returns for less than one year. Holding period returns may not present an accurate picture of the returns from a fund if the initial value or the end value used for calculation was too high or low. To eliminate this impact rolling returns are calculated. Rolling returns is the average annualized return calculated for multiple consecutive holding periods in an evaluation period. For example, all consecutive one year returns in a three-year period with a daily/weekly/monthly rollover is calculated \n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 254)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_445_445",
    "question": "Explain This is explained in the below example as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 256).",
    "answer": "### This is explained in the below example\n\n256 scheme, the investors who stay invested would be exposed to even greater risks. This is explained in the below example: Assume that XYZ Debt Fund investment in debentures of ABC Ltd. is to the extent of 5 percent of scheme’s NAV. Sometime later the said debenture defaulted on repayment. If the segregated portfolio was not created, the debenture would continue to remain part of the portfolio. If various investors due to this credit default withdraw 50 percent of the money from the scheme, the scheme would be required to sell the debentures that potential buyers are ready to buy. That means the scheme would end up holding debenture of ABC Ltd. and sell some other papers. In such a case, the exposure to ABC Ltd.’s debenture on the remaining portfolio would be 10 percent. The investors, who continued to stay invested got a bigger problem. In 2018 and 2019 there have been a few credit events that hit even the liquid funds, ultra- short-term debt funds, and low duration funds. This highl\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 256)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_446_446",
    "question": "Explain Month Scheme 1 Scheme 2 4 6 5 Average Return 5 3 as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 258).",
    "answer": "### Month Scheme 1 Scheme 2 4 6 5 Average Return 5 3\n\n258 Month Scheme 1 Scheme 2 4 6 5 Average Return 5 3.75 Variance 0.67 39.58 Variance measures the fluctuation in periodic returns of a scheme, as compared to its own average return. This can be easily calculated in MS Excel using the following function: = var (range of cells where the periodic returns are calculated)99 Variance as a measure of risk is relevant for both debt and equity schemes. 10.7.2 Standard Deviation Like Variance, Standard Deviation too measures the fluctuation in periodic returns of a scheme in relation to its own average return. Mathematically, standard deviation is equal to the square root of variance. Standard deviation is a measure of total risk in an investment. As a measure of risk, it is relevant for both debt and equity schemes. A high standard deviation indicates greater volatility in the returns and greater risk. Comparing the standard deviation of a scheme with that of the benchmark and peer group funds gives the investor a perspective of the risk in the\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 258)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_447_447",
    "question": "Explain Illustration 10 as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 259).",
    "answer": "### Illustration 10\n\n259 Illustration 10.1: Calculating standard deviation Standard deviation is a statistical measure of how much the scheme’s return varies as compared to its own past standard. It is a measure of total risk in the scheme. Higher the standard deviation, riskier the scheme is. The standard deviation has been calculated above, based on weekly returns. 52 weeks represent a year. Therefore, the standard deviation can be annualised by multiplying the weekly number by the square root of 52 [written in excel as ‘sqrt (52)’]. The annualised standard deviation would therefore be 0.65 X sqrt (52) i.e., 4.70 percent (rounded). While working with monthly returns, the standard deviation would be multiplied by sqrt (12); in the case of daily returns, it would be multiplied by sqrt (252), because there are 252 trading days in a year, after keeping out the non-trading days (Saturdays, Sundays, holidays). 10.7.3 Beta Beta is based on the Capital Asset Pricing Model (CAPM), which states that there are two \n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 259)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_448_448",
    "question": "Explain An investment with a beta of 1 as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 260).",
    "answer": "### An investment with a beta of 1\n\n260 applies to increase as well as fall in values. An investment with a beta of 1.2 will move by 12 percent both on the upside and downside when markets move (up/down) by 10 percent. Beta as a measure of risk is relevant only for equity schemes. 10.7.4 Modified Duration Modified duration measures the sensitivity of value of a debt security to changes in interest rates. Higher the modified duration, higher is the interest sensitive risk in a debt portfolio. A professional investor would rely on modified duration as a better measure of sensitivity to interest rate changes. 10.7.5 Weighted Average Maturity Broadly, it can be said that the extent of fluctuation in value of the fixed rate debt security is a function of its time to maturity (balance tenor). Longer the balance tenor, higher would be the fluctuation in value of the fixed rate debt security arising out of the same change in interest rates in the market. This has led to the concept of weighted average maturity in debt schemes. I\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 260)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_449_449",
    "question": "Explain Exposures limits to different Sectors, Entities and Asset Cla as covered in NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026 (Page 256).",
    "answer": "### Exposures limits to different Sectors, Entities and Asset Cla\n\n256 15.6 Exposures limits to different Sectors, Entities and Asset Classes As per the SEBI PMS Regulations 2020, the agreement between the portfolio manager and the investor must include the investment approach. An investment approach is a broad outlay of the type of securities and permissible instruments to be invested in by the portfolio manager for the investor, taking into account factors specific to investor and securities. It should also include the type of instruments and proportion of exposure. After taking into account the investor’s objective, risk appetite, liquidity needs, tax and other regulatory constraints, time horizon for investment, exposure limits to specific sectors, entities and asset classes can be set to avoid “concentration risk”. The portfolio manager needs to adhere to these exposure limits while managing investments. 15.7 Unique needs and preferences Sometimes investors have idiosyncratic concerns. They may have personal, social ethical, cultural and preferen\n\n*Source: NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026.pdf (Page 256)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_450_450",
    "question": "Explain What is Valuation as covered in NISM-Series-XV-Research Analyst Workbook - September 2026 (Page 253).",
    "answer": "### What is Valuation\n\n253 What is Valuation/intrinsic value of the business? How confident I am on valuation Is business cheap relative to itself, peers and market on various valuation parameters (Price, P/E, P/BV, Price/Sales etc.) over a period of time (Last 5 years) What justifies Margin of Safety (MOS). Business is available at what discount to its intrinsic value Reasons of market mispricing and likelihood of correction. Final Decision Parameters Sample Research Reports: • https://www.bseindia.com/investors/Research.aspx • https://www.nseindia.com/content/corporate/eq_research_reports.htm\n\n*Source: NISM-Series-XV-Research Analyst Workbook - September 2026.pdf (Page 253)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_451_451",
    "question": "Explain In addition to the primary responsibility of administering In as covered in NISM-Series-XV-Research Analyst Workbook - September 2026 (Page 257).",
    "answer": "### In addition to the primary responsibility of administering In\n\n257 In addition to the primary responsibility of administering India’s monetary policy, RBI has other important responsibilities, such as financial supervision. The main functions of RBI are listed as below: 1. As the monetary authority: to formulate, implement and monitor the monetary policy in a manner as to maintain price stability while ensuring an adequate flow of credit to productive sectors of the economy. 2. As the regulator and supervisor of the financial system: To prescribe broad parameters of banking operations within which Indian banking and financial system functions. The objective here is to maintain public confidence in the system, protect the interest of the people who have deposited money with the banking system and facilitate cost-effective banking services to the public. 3. As the manager of Foreign Exchange: To administer the Foreign Exchange Management Act 1999, in a manner as to facilitate external trade and payment and promote orderly development and maintenance\n\n*Source: NISM-Series-XV-Research Analyst Workbook - September 2026.pdf (Page 257)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_452_452",
    "question": "Explain Act, Rules and Regulations made there under as covered in NISM-Series-XV-Research Analyst Workbook - September 2026 (Page 258).",
    "answer": "### Act, Rules and Regulations made there under\n\n258 regulate all market intermediaries and also to penalize them in case of violations of the provisions of the Act, Rules and Regulations made there under. SEBI has full autonomy and authority to regulate and develop an orderly securities market. The main functions of SEBI are listed as below: • Protecting the interests of investors in securities. • Promoting the development of the securities market. • Regulating the business in stock exchanges and any other securities markets. • Registering and regulating the working of stock brokers, sub–brokers etc. • Promoting and regulating self-regulatory organizations in securities market • Promote investors’ education and training of intermediaries in the securities market. • Prohibit insider trading in securities • Prohibiting fraudulent and unfair trade practices • Regulate substantial acquisition of shares and takeover of companies • Calling for information from, undertaking inspection, conducting inquiries and audits of the stock exchanges\n\n*Source: NISM-Series-XV-Research Analyst Workbook - September 2026.pdf (Page 258)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_453_453",
    "question": "Explain IRDAI supervises the functioning of the Tariff Advisory Commi as covered in NISM-Series-XV-Research Analyst Workbook - September 2026 (Page 259).",
    "answer": "### IRDAI supervises the functioning of the Tariff Advisory Commi\n\n259 intermediaries and the payment of commission to distributors. IRDAI supervises the functioning of the Tariff Advisory Committee that determines the rates for general insurance products. It also lays down the modalities for investment of funds by insurance companies. 14.1.6 Pension Fund Regulatory and Development Authority (PFRDA) The PFRDA is the authority entrusted to act as a regulator of the pension sector in India under the PFRDA Act, 2013. It was constituted in October 2003 with the following responsibilities: (a) To promote old age income security by establishing, developing and regulating pension funds, (b) To protect the interests of subscribers to schemes of pension funds and related matters. The PFRDA has been assigned the responsibility of designing the structure of funds and constituents in the National Pension System (NPS). It is responsible for registering the various constituents such as the fund managers, custodians, Central record keeping agency and trustee banks a\n\n*Source: NISM-Series-XV-Research Analyst Workbook - September 2026.pdf (Page 259)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_454_454",
    "question": "Explain Corporatization and demutualization of stock exchanges 3 as covered in NISM-Series-XV-Research Analyst Workbook - September 2026 (Page 260).",
    "answer": "### Corporatization and demutualization of stock exchanges 3\n\n260 2. Corporatization and demutualization of stock exchanges 3. The power of the Central Government to call for periodical returns from stock exchanges 4. The power of SEBI to make or amend bye-laws of recognized stock exchanges 5. The power of the Central Government (exercisable by SEBI also) to supersede the governing body of a recognized stock exchange 6. The power to suspend business of recognized stock exchanges 7. The power to prohibit undesirable speculation 14.2.2 Securities and Exchange Board of India Act, 1992 The SEBI Act of 1992 was enacted “to provide for the establishment of a Board to protect the interests of investors in securities and to promote the development of, and to regulate, the securities market and for matters connected therewith or incidental thereto”. The SEBI in the broader sense performs the functions as stated in the above paragraph, however, without any prejudice to the generality, the act also provides for the following measures: Section 11(1) of the S\n\n*Source: NISM-Series-XV-Research Analyst Workbook - September 2026.pdf (Page 260)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_455_455",
    "question": "Explain Credit rating too changes over time as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 261).",
    "answer": "### Credit rating too changes over time\n\n261 Credit rating too changes over time. A security that was rated ‘AAA’, can get downgraded to say, ‘AA’. In that case, the yield expectations from the security would go up, leading to a decline in its market value. Thus, a shrewd investor who anticipates an improvement in credit rating on an instrument can benefit from the increase in its value that would follow. 10.8 Certain Provisions with respect to Credit risk In the debt markets, the credit risk arises on account of three things, viz., default, delay in payments, or rating downgrade. Any of these may result in fall in prices of the concerned debt securities. Such an event is also called a credit event. Whenever a credit event happens, it may lead to reduction in the trading volume of the respective paper. In such a case, mutual funds may come under stress, if a large part of the scheme is redeemed. Here is an example to understand this: Assume that a scheme worth Rs. 10,000 crores hold 8 percent exposure in a single debt paper–d\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 261)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_456_456",
    "question": "Explain In order to reduce the impact of such risks, SEBI has allowed as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 262).",
    "answer": "### In order to reduce the impact of such risks, SEBI has allowed\n\n262 redemptions. In order to reduce the impact of such risks, SEBI has allowed two provisions: 1. Gating or restriction on redemption in mutual funds 2. Segregated portfolios or side-pocketing 10.8.1 Gating or restriction on redemption in mutual funds As a philosophy, restriction on redemption should apply during excess redemption requests that could arise in overall market crisis situations rather than exceptional circumstances of entity specific situations. The circumstances calling for restriction on redemption should be such that illiquidity is caused in almost all securities affecting the market at large, rather than in any issuer specific securities. In order to protect the interest of the investors, the following requirement shall be observed before imposing restriction on redemptions: Such restrictions may be imposed only when there are circumstances leading to a systemic crisis or event that severely constricts market liquidity or the efficient functioning of markets such as: \n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 262)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_457_457",
    "question": "Explain The above information to investors shall be disclosed promine as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 263).",
    "answer": "### The above information to investors shall be disclosed promine\n\n263 without such restriction and remaining part, i.e., amounts over and above Rs. 2 lakhs shall be subject to the restriction. The above information to investors shall be disclosed prominently and extensively in the scheme related documents regarding the possibility that their right to redeem may be restricted in such exceptional circumstances and the time limit for which it can be restricted. 10.8.2 Segregated portfolio or side pocketing To ensure fair treatment to all investors in case of a credit event and to deal with the liquidity risk, in December 2018, SEBI permitted creation of segregated portfolio of debt and money market instruments by mutual funds schemes. “Segregated portfolio” means a portfolio, comprising of debt or money market instrument affected by a credit event, that has been segregated in a mutual fund scheme. “Main portfolio” means the scheme portfolio excluding the segregated portfolio. Asset Management Company (AMC) were allowed to create segregated portfolio in \n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 263)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_458_458",
    "question": "Explain AMC shall issue a press release immediately regarding details as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 264).",
    "answer": "### AMC shall issue a press release immediately regarding details\n\n264  AMC shall issue a press release immediately regarding details about segregated portfolio.  NAV of both segregated and main portfolio shall be disclosed from the day of the credit event.  All existing investors shall be allotted equal number of units in the segregated portfolio as held in the main portfolio as on the day of the credit event.  No redemption or subscription is allowed in the segregated portfolio. However, in order to facilitate exit to unitholders in segregated portfolio, AMC shall enable listing of units of segregated portfolio on the recognized stock exchange within 10 working days of creation of segregated portfolio and also enable transfer of such units on receipt of transfer requests. Upon trustee’s approval to create a segregated portfolio, the investors redeeming proceeds based on the NAV of main portfolio will continue to hold the units of segregated portfolio. However, investors subscribing to the scheme, will be allotted units only in the main portfolio\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 264)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_459_459",
    "question": "Explain Securities comprising segregated portfolio may not realize an as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 265).",
    "answer": "### Securities comprising segregated portfolio may not realize an\n\n265 time of recovery of money from the issuer. 2) Securities comprising segregated portfolio may not realize any value. 3) Listing of units of segregated portfolio in recognized stock exchange does not necessarily guarantee their liquidity. There may not be active trading of units in the stock market. Further trading price of units on the stock market may be significantly lower than the prevailing NAV. The following case illustrates the concept of segregated portfolios. Illustration of Segregated Portfolio: Portfolio Date: 30 September 2019 Downgrade event date: 30 September 2019 Downgrade Security: 8 percent XYZ ltd. from A- to C Valuation marked down: 50 percent Before marked down, the security was valued at Rs.99.105/- per unit. On the date of credit event i.e., on 30 September 2019, NCD of 8 percent XYZ Ltd will be moved to a segregated portfolio. Main portfolio as on 30th September 2019 Security Rating Type of security Qty Price Per Unit (INR) Market Value (INR) 7.80% AVC Ltd. (B)\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 265)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_460_460",
    "question": "Explain NAV per unit as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 266).",
    "answer": "### NAV per unit\n\n266 NAV per unit (INR) 876.2427 This security was marked down by 50 percent on the date of credit event. Total Portfolio value after creation of segregated portfolio Total Value Particular Number of Units Main Portfolio 10,000 Segregated Portfolio 10,000 (INR lakhs) Total Value 87,62,427 1,238,800 1,00,01,227 NAV per unit (INR) 876.2427 123.88 1000.1227 Risk mitigation We have discussed the various aspects of risks in MF investments. However, there are mitigants as well. Equity: Adequately long holding period is a great leveller. While price fluctuations in the market do happen, history shows that the longer your holding period, the lower is the volatility in your returns. As an example, if your holding period is one year in an equity fund, you stand to earn highly positive, moderate or deeply negative returns, depending on market movement. If your holding period is five years, the extremes i.e., highly positive or highly negative would be more in a range. You are likely to earn positi\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 266)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_461_461",
    "question": "Explain Chapter 10 as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 267).",
    "answer": "### Chapter 10\n\n267 Chapter 10: Sample Questions 1. Unsystematic risk can be reduced through diversification. State whether True or False. a. True b. False 2. Which of the following type of analysis tracks the price and volume data related to trading in the security? a. Quantitative analysis b. Fundamental analysis c. Technical analysis d. Situation analysis 3. An investor invested in scheme A when the scheme’s NAV was Rs. 120 per unit. The investor redeemed the investments at the NAV of Rs. 135. Calculate the simple return. a. 10.00 percent b. 11.11 percent c. 12.50 percent d. 15.00 percent 4. Which of the following is a measure of fluctuation in periodic returns in an equity mutual fund scheme? a. Variance b. Sharpe ratio c. Modified duration d. Jensen’s Alpha\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 267)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_462_462",
    "question": "Explain At a later date, the fund may choose to change the benchmark as covered in NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026 (Page 269).",
    "answer": "### At a later date, the fund may choose to change the benchmark\n\n269 At a later date, the fund may choose to change the benchmark. This could be for various reasons. For instance, the investment objective of the scheme may change, or the construction of the index may change, or a better index may become available in the market. AMCs can change the benchmark in consultation with the trustees. Further, the change needs to be justified and documented. Mutual fund schemes are required to disclose the name(s) of benchmark index/indices with which the scheme performance is compared. 11.2 Price Return Index or Total Return Index Earlier, the Mutual Fund schemes were benchmarked to the Price Return variant of an Index (PRI). PRI only captures capital gains of the index constituents. With effect from February 1, 2018, the mutual fund schemes are benchmarked to the Total Return variant of an Index (TRI). The Total Return variant of an index takes into account all dividends/interest payments that are generated from the basket of constituents that make up the i\n\n*Source: NISM-Series V-A Mutual Fund Distributors Certification Examination_March 2026.pdf (Page 269)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_463_463",
    "question": "Explain Calculation of Wealth Relative Return made during the year We as covered in NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026 (Page 270).",
    "answer": "### Calculation of Wealth Relative Return made during the year We\n\n270 Table: Calculation of Wealth Relative Return made during the year Wealth Relative 2015 -0.05 0.9500 2016 -0.152 0.8480 2017 0.081 1.0810 2018 0.3075 1.3075 2019 0.1765 1.1765 The next step is to create a cumulative wealth relative for the entire evaluation period by multiplying each period wealth relative as shown below. Cumulative wealth relative = 0.95 x 0.848 x 1.081 x 1.3075 x 1.1765 = 1.3396 Cumulative wealth relative tells us what one rupee has grown over a period of time, in this case five-year period. In this example one rupee has become Rs.1.3396 in a period of five years. The compound annual return can be calculated as: TWRR = (1.3396 ^ (1/5)) - 1 = 6.021% The TWRR is the same as geometric return. Note that unless the sub periods constitute exactly one year, time-weighted rate of return will not be expressed as an annual rate, and we have to annualize the return. Securities Exchange Board of India (Portfolio Managers) Regulation, 2020 prescribes discretionary portfolio ma\n\n*Source: NISM-Series-X-A Investment Adviser (Level 1) Certification Examination_sep_2026.pdf (Page 270)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_464_464",
    "question": "Explain To perform such functions and to exercise such powers under t as covered in NISM-Series-XV-Research Analyst Workbook - September 2026 (Page 261).",
    "answer": "### To perform such functions and to exercise such powers under t\n\n261 j) To perform such functions and to exercise such powers under the Securities Contracts (Regulation) Act, 1956 as may be delegated to it by the Central Government k) To levy fees or other charges pursuant to implementation of this section l) To conduct research for the above purposes Further, SEBI is also empowered to enforce disclosure of information or to furnish information to agencies as may be deemed necessary. SEBI Act, 1992, empowers SEBI to impose penalties and initiate adjudication proceedings against intermediaries and market participants on various grounds. 14.2.3 Securities and Exchange Board of India (Prohibition of Insider Trading) Regulations, 2015 The regulations prohibiting insider trading have been made pursuant to section 30 of the SEBI Act, 1992. The regulations define “insider” as any person who is a connected person or one in possession of or having access to unpublished price sensitive information. A connected person means: i. any person who is or has been, d\n\n*Source: NISM-Series-XV-Research Analyst Workbook - September 2026.pdf (Page 261)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_465_465",
    "question": "Explain Hindu undivided family, company or association of persons whe as covered in NISM-Series-XV-Research Analyst Workbook - September 2026 (Page 262).",
    "answer": "### Hindu undivided family, company or association of persons whe\n\n262 (h) an official or an employee of a self-regulatory organization recognized or authorized by the SEBI; or (i) a banker of the company; or (j) a concern, firm, trust, Hindu undivided family, company or association of persons wherein a director of a company or his relative or banker of the company, has more than ten per cent of the holding or interest; or (k) a firm or its partner or its employee in which a connected person specified in sub-clause (i) of clause (d) is also a partner; or (l) a person sharing household or residence with a connected person specified in sub-clause (i) of clause (d); The Regulation 2(n) defines unpublished price sensitive information as any information, relating to a company or its securities, directly or indirectly, that is not generally available which upon becoming generally available, is likely to materially affect the price of the securities and shall, ordinarily including but not restricted to, information relating to the following: – i. financial r\n\n*Source: NISM-Series-XV-Research Analyst Workbook - September 2026.pdf (Page 262)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_466_466",
    "question": "Explain India or abroad, by any regulatory, statutory, enforcement au as covered in NISM-Series-XV-Research Analyst Workbook - September 2026 (Page 263).",
    "answer": "### India or abroad, by any regulatory, statutory, enforcement au\n\n263 xii. initiation of forensic audit, by whatever name called, by the company or any other entity for detecting mis-statement in financials, misappropriation/ siphoning or diversion of funds and receipt of final forensic audit report; xiii. action(s) initiated or orders passed within India or abroad, by any regulatory, statutory, enforcement authority or judicial body against the company or its directors, key managerial personnel, promoter or subsidiary, in relation to the company; xiv. outcome of any litigation(s) or dispute(s) which may have an impact on the company; xv. giving of guarantees or indemnity or becoming a surety, by whatever named called, for any third party, by the company not in the normal course of business; xvi. granting, withdrawal, surrender, cancellation or suspension of key licenses or regulatory approvals.15; Regulation 3 (1) of the SEBI (Prohibition of Insider Trading) Regulations 2015 states that an insider shall not communicate, provide, or allow access to a\n\n*Source: NISM-Series-XV-Research Analyst Workbook - September 2026.pdf (Page 263)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_467_467",
    "question": "Explain The continuous disclosures have to be made in such form and s as covered in NISM-Series-XV-Research Analyst Workbook - September 2026 (Page 264).",
    "answer": "### The continuous disclosures have to be made in such form and s\n\n264 promoter. The continuous disclosures have to be made in such form and such manner as may be specified by the Board from time to time. As per the SEBI’s Regulations, an organization needs to appoint a compliance officer who is responsible for setting forth policies and procedures and monitoring adherence to the code of fair disclosure and code of conduct aimed at preservation of “Price Sensitive Information”. The principles of fair disclosure include ensuring prompt, uniform and universal dissemination of UPSI to avoid selective disclosure, ensuring information provided to analysts and consultants is not UPSI and developing best practices to record the proceedings in meetings with analysts and investor relation conferences to ensure official confirmation of the information provided. Designated persons who have access to information as part of their functions cannot trade in the securities during the period in which they are expected to hold UPSI. The compliance officer will decide w\n\n*Source: NISM-Series-XV-Research Analyst Workbook - September 2026.pdf (Page 264)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_468_468",
    "question": "Explain Compliance Officer and the Analysts who prepare research repo as covered in NISM-Series-XV-Research Analyst Workbook - September 2026 (Page 265).",
    "answer": "### Compliance Officer and the Analysts who prepare research repo\n\n265 company(s) to the Compliance Officer and the Analysts who prepare research report of listed company shall not trade in securities of that company for thirty days from preparation of such report.\" 14.2.4 SEBI (Prohibition of Fraudulent and Unfair Trade Practices relating to Securities Markets) Regulation, 2003 The SEBI (Prohibition of Fraudulent and Unfair Trade Practices relating to Securities Market) Regulations prohibit fraudulent, unfair and manipulative trade practices in securities. These regulations have been made in exercise of the powers conferred by section 30 of the SEBI Act, 1992. Regulation 2(1) (c) defines fraud as inclusive of any act, expression, omission or concealment committed to induce another person or his agent to deal in securities. There may or may not be wrongful gain or avoidance of any loss. However, that is inconsequential in determining if fraud has been committed. Some of the instances cited are as follows: a) A wilful misrepresentation of the truth or \n\n*Source: NISM-Series-XV-Research Analyst Workbook - September 2026.pdf (Page 265)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_469_469",
    "question": "Explain Act or the rules and the regulations made there under as covered in NISM-Series-XV-Research Analyst Workbook - September 2026 (Page 266).",
    "answer": "### Act or the rules and the regulations made there under\n\n266 proposed to be listed on are cognized stock exchange in contravention of the provisions of the Act or the rules and the regulations made there under. Prohibition of Manipulative, Fraudulent and Unfair Trade Practices SEBI PFUTP Regulations clarify that without prejudice to the provisions of these regulations, no person shall indulge in a manipulative, fraudulent or an unfair trade practice in securities markets. It is further states that dealing in securities shall be deemed to be a manipulative, fraudulent or unfair trade practice if it involves any of the following: a) knowingly indulging in an act which creates a false or misleading appearance of trading in the securities market; b) dealing in security not intended to effect transfer of beneficial ownership but intended to operate only as a device to inflate, depress or cause fluctuations in the price of such security for wrongful gain or avoidance of loss; c) inducing any person to subscribe to an issue of the securities for fr\n\n*Source: NISM-Series-XV-Research Analyst Workbook - September 2026.pdf (Page 266)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_470_470",
    "question": "Explain Investigation Chapter III of the SEBI as covered in NISM-Series-XV-Research Analyst Workbook - September 2026 (Page 268).",
    "answer": "### Investigation Chapter III of the SEBI\n\n268 Investigation Chapter III of the SEBI (Unfair Trade Practices) Regulations, 2003 relates to investigation of transactions of the nature described above. In particular, under regulation 8(1), it shall be the duty of every person who is under investigation: a) To produce books, accounts and documents that may be required by the Investigating Authority and also to furnish statements and information that is sought. b) To appear before the Investigating Authority personally when required to do so and to answer questions posed by the authority. SEBI may without prejudice to the provisions contained in sub-sections (1), (2), (2A) and (3) of section 11 and section 11B of the SEBI Act, by an order in the interests of the investors and the securities market issue or take any of the following actions or directions, either pending investigation or enquiry or on completion of the investigation or enquiry namely: a) Suspend the trading of the security found to be or prima facie found to be invol\n\n*Source: NISM-Series-XV-Research Analyst Workbook - September 2026.pdf (Page 268)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_471_471",
    "question": "Explain In this context the Research Analysts play an important role as covered in NISM-Series-XV-Research Analyst Workbook - September 2026 (Page 269).",
    "answer": "### In this context the Research Analysts play an important role\n\n269 In this context the Research Analysts play an important role. They study Companies and industries, analyse raw data, and make forecasts or recommendations about whether to buy, hold or sell securities. They analyse information to provide recommendations about investments in securities to their clients. Investors often view analysts as experts and important sources of information about the securities they review and often rely on their advice. However, such advice from investment analysts is many times prone to conflicts of interest that may prevent them from offering independent and unbiased opinions. Since the prime objective is to protect investors and enhance confidence in the market, it is a major concern of regulatory authorities to identify and deal with conflicts of interest arising from the production and dissemination of research reports. Indeed, the effort to address potential conflicts of interest affecting the production and dissemination of research by securities firms\n\n*Source: NISM-Series-XV-Research Analyst Workbook - September 2026.pdf (Page 269)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "nism_472_472",
    "question": "Explain Accordingly, SEBI as covered in NISM-Series-XV-Research Analyst Workbook - September 2026 (Page 270).",
    "answer": "### Accordingly, SEBI\n\n270 Accordingly, SEBI (Research Analyst) Regulation, 2014 has come into existence. These regulations and its amendments set forth requirements to foster objectivity and transparency in security research and provide investors with more reliable and useful information to make investment decisions. Some of the important provisions of these regulations are defined here: Regulation 3: Application for grant of certificate On and from the commencement of these regulations, no person shall act as a research analyst or research entity or hold itself out as a research analyst unless he has obtained a certificate of registration from SEBI under these regulations: • Provided that any person acting as research analyst or research entity before the commencement of these regulations may continue to do so for a period of six months from such commencement or, if it has made an application for a certificate of registration under sub-regulation (2) within the said period of six months, till the disposal \n\n*Source: NISM-Series-XV-Research Analyst Workbook - September 2026.pdf (Page 270)*",
    "domain": "nism_sebi_regulations",
    "status": "verified_trained"
  },
  {
    "id": "fin_tr_1_1",
    "question": "Explain the accounting equation.",
    "answer": "The accounting equation is: Assets = Capital + Liabilities. It shows that the resources of a business are financed either by the owner's claim (capital) or by outsiders' claims (liabilities). Every transaction affects the equation while keeping both sides equal.",
    "domain": "accountancy",
    "status": "verified_trained"
  },
  {
    "id": "fin_tr_2_2",
    "question": "The owner starts a business with ₹80,000 cash. Show the effect on the accounting equation.",
    "answer": "Cash (an asset) increases by ₹80,000 and capital increases by ₹80,000. Assets = Capital + Liabilities becomes ₹80,000 = ₹80,000 + ₹0. The equation remains balanced.",
    "domain": "accountancy",
    "status": "verified_trained"
  },
  {
    "id": "fin_tr_3_3",
    "question": "What is the difference between capital expenditure and revenue expenditure?",
    "answer": "Capital expenditure is incurred to acquire or improve a long-term asset and normally provides benefits over more than one accounting period, such as buying machinery. Revenue expenditure is incurred for day-to-day operations and is generally consumed within the current accounting period, such as routine repairs or office electricity.",
    "domain": "accountancy",
    "status": "verified_trained"
  },
  {
    "id": "fin_tr_4_4",
    "question": "Explain the rule of debit and credit for personal, real and nominal accounts.",
    "answer": "Traditional rules are: Personal accounts — debit the receiver and credit the giver; Real accounts — debit what comes in and credit what goes out; Nominal accounts — debit expenses and losses and credit incomes and gains. Apply the rules to the nature of each transaction.",
    "domain": "accountancy",
    "status": "verified_trained"
  },
  {
    "id": "fin_tr_5_5",
    "question": "Goods costing ₹12,000 are purchased for cash. Give the journal entry.",
    "answer": "Purchases A/c Dr. ₹12,000; To Cash A/c ₹12,000. Narration: Being goods purchased for cash. Purchases is debited because it is an expense-related trading account, and Cash is credited because cash goes out.",
    "domain": "accountancy",
    "status": "verified_trained"
  },
  {
    "id": "fin_tr_6_6",
    "question": "Goods worth ₹5,000 are sold on credit to Ravi. Give the journal entry.",
    "answer": "Ravi A/c Dr. ₹5,000; To Sales A/c ₹5,000. Narration: Being goods sold on credit to Ravi. Ravi is debited because the customer becomes a debtor, and Sales is credited because sales income is recognised.",
    "domain": "accountancy",
    "status": "verified_trained"
  },
  {
    "id": "fin_tr_7_7",
    "question": "What is a trial balance and what are its limitations?",
    "answer": "A trial balance is a statement listing ledger account balances on a particular date, with debit and credit balances in separate columns. It helps check the arithmetical agreement of ledger postings. Agreement does not prove that all entries are correct: errors of omission, principle, compensating errors and some original-entry errors may remain undetected.",
    "domain": "accountancy",
    "status": "verified_trained"
  },
  {
    "id": "fin_tr_8_8",
    "question": "A business has sales of ₹90,000 and cost of goods sold of ₹58,000. Calculate gross profit.",
    "answer": "Gross Profit = Net Sales − Cost of Goods Sold = ₹90,000 − ₹58,000 = ₹32,000. Gross profit is the profit earned from trading before indirect expenses are deducted.",
    "domain": "accountancy",
    "status": "verified_trained"
  },
  {
    "id": "fin_tr_9_9",
    "question": "Opening stock is ₹10,000, purchases ₹40,000, purchase returns ₹2,000, direct wages ₹5,000 and closing stock ₹8,000. Calculate cost of goods sold, assuming no other direct items.",
    "answer": "Net Purchases = ₹40,000 − ₹2,000 = ₹38,000. Cost of Goods Sold = Opening Stock + Net Purchases + Direct Wages − Closing Stock = ₹10,000 + ₹38,000 + ₹5,000 − ₹8,000 = ₹45,000.",
    "domain": "accountancy",
    "status": "verified_trained"
  },
  {
    "id": "fin_tr_10_10",
    "question": "A machine costs ₹50,000, has a residual value of ₹5,000 and useful life of 5 years. Calculate annual straight-line depreciation.",
    "answer": "Annual Depreciation = (Cost − Residual Value) ÷ Useful Life = (₹50,000 − ₹5,000) ÷ 5 = ₹9,000 per year. This assumes the asset is available for use for a full year.",
    "domain": "accountancy",
    "status": "verified_trained"
  },
  {
    "id": "fin_tr_11_11",
    "question": "What is the difference between a trade discount and a cash discount?",
    "answer": "A trade discount is a reduction from the list price, usually given at the time of sale or purchase; it is generally not recorded separately in the books. A cash discount is allowed to encourage prompt payment and is recorded in the accounts when earned or allowed.",
    "domain": "accountancy",
    "status": "verified_trained"
  },
  {
    "id": "fin_tr_12_12",
    "question": "What is a bank reconciliation statement?",
    "answer": "A bank reconciliation statement explains the differences between the bank balance shown by the cash book and the balance shown by the bank statement on a particular date. Differences may arise from cheques issued but not presented, deposits not yet credited, bank charges or direct bank transactions.",
    "domain": "accountancy",
    "status": "verified_trained"
  },
  {
    "id": "fin_tr_13_13",
    "question": "A business has current assets of ₹1,20,000 and current liabilities of ₹60,000. Calculate the current ratio.",
    "answer": "Current Ratio = Current Assets ÷ Current Liabilities = ₹1,20,000 ÷ ₹60,000 = 2:1. This means the business has ₹2 of current assets for every ₹1 of current liabilities. Interpretation depends on the industry and quality of assets.",
    "domain": "accountancy",
    "status": "verified_trained"
  },
  {
    "id": "fin_tr_14_14",
    "question": "What is the difference between gross profit and net profit?",
    "answer": "Gross profit is net sales minus cost of goods sold. Net profit is the final profit after considering indirect expenses and other incomes and expenses. Gross profit measures trading performance, while net profit reflects the overall result for the period.",
    "domain": "accountancy",
    "status": "verified_trained"
  },
  {
    "id": "fin_tr_15_15",
    "question": "A debtor owing ₹4,000 becomes irrecoverable. Give the journal entry.",
    "answer": "Bad Debts A/c Dr. ₹4,000; To Debtor's A/c ₹4,000. The amount is treated as a loss because it is no longer expected to be collected.",
    "domain": "accountancy",
    "status": "verified_trained"
  },
  {
    "id": "fin_tr_16_16",
    "question": "Explain the law of demand.",
    "answer": "Other things remaining constant, quantity demanded generally rises when price falls and falls when price rises. This inverse relationship between price and quantity demanded is called the law of demand. Factors such as income, tastes and prices of related goods are assumed unchanged.",
    "domain": "economics",
    "status": "verified_trained"
  },
  {
    "id": "fin_tr_17_17",
    "question": "What is price elasticity of demand?",
    "answer": "Price elasticity of demand measures how responsive quantity demanded is to a change in price. It is calculated as percentage change in quantity demanded divided by percentage change in price. The result is often negative because price and quantity demanded usually move in opposite directions; many explanations use its absolute value.",
    "domain": "economics",
    "status": "verified_trained"
  },
  {
    "id": "fin_tr_18_18",
    "question": "Price rises by 10% and quantity demanded falls by 20%. Calculate the price elasticity of demand using the percentage method.",
    "answer": "Price Elasticity of Demand = Percentage Change in Quantity Demanded ÷ Percentage Change in Price = −20% ÷ 10% = −2. Its absolute value is 2, so demand is elastic under this calculation.",
    "domain": "economics",
    "status": "verified_trained"
  },
  {
    "id": "fin_tr_19_19",
    "question": "What is opportunity cost? Give an example.",
    "answer": "Opportunity cost is the value of the next-best alternative that is given up when a choice is made. If a student uses an hour to attend a business seminar instead of doing a paid task worth ₹200, the opportunity cost may be ₹200, assuming that is the next-best alternative.",
    "domain": "economics",
    "status": "verified_trained"
  },
  {
    "id": "fin_tr_20_20",
    "question": "Distinguish between microeconomics and macroeconomics.",
    "answer": "Microeconomics studies individual economic units such as consumers, firms and particular markets. Macroeconomics studies the economy as a whole, including aggregate output, inflation, unemployment and national income.",
    "domain": "economics",
    "status": "verified_trained"
  },
  {
    "id": "fin_tr_21_21",
    "question": "Find the arithmetic mean of 4, 6, 8, 10 and 12.",
    "answer": "Mean = Sum of observations ÷ Number of observations = (4 + 6 + 8 + 10 + 12) ÷ 5 = 40 ÷ 5 = 8.",
    "domain": "economics",
    "status": "verified_trained"
  },
  {
    "id": "fin_tr_22_22",
    "question": "Find the median of 3, 9, 5, 7 and 11.",
    "answer": "Arrange the values in ascending order: 3, 5, 7, 9, 11. There are five observations, so the middle (third) value is the median. Median = 7.",
    "domain": "economics",
    "status": "verified_trained"
  },
  {
    "id": "fin_tr_23_23",
    "question": "What is inflation?",
    "answer": "Inflation is a sustained increase in the general price level of goods and services over time. When inflation occurs, the purchasing power of money generally falls. A price rise in only one product is not, by itself, enough to establish general inflation.",
    "domain": "economics",
    "status": "verified_trained"
  },
  {
    "id": "fin_tr_24_24",
    "question": "Explain the difference between GDP and GNP in simple terms.",
    "answer": "Gross Domestic Product (GDP) measures the value of final goods and services produced within a country's domestic territory during a period. Gross National Product (GNP) is GDP plus net factor income from abroad. The key distinction is domestic territory versus income attributable to residents/nationals, according to the national accounting convention used.",
    "domain": "economics",
    "status": "verified_trained"
  },
  {
    "id": "fin_tr_25_25",
    "question": "What is business risk?",
    "answer": "Business risk is the possibility of inadequate profits or losses due to uncertainties in business operations. Causes include changes in demand, competition, technology, government policy, natural events and operational failures. Business risk cannot be eliminated completely, but it can be managed.",
    "domain": "business_studies",
    "status": "verified_trained"
  },
  {
    "id": "fin_tr_26_26",
    "question": "Explain the difference between a public company and a private company in India.",
    "answer": "Under the Indian Companies Act framework, a private company restricts the right to transfer shares, limits the number of members as specified by law and prohibits invitations to the public to subscribe for its securities. A public company is not subject to those private-company restrictions and may raise capital from the public subject to applicable laws and regulations. Exact compliance requirements depend on the company's circumstances and current law.",
    "domain": "business_studies",
    "status": "verified_trained"
  },
  {
    "id": "fin_tr_27_27",
    "question": "What are the main sources of business finance?",
    "answer": "Common sources include equity shares, preference shares, debentures, retained earnings, bank loans, trade credit, public deposits where permitted, lease finance and other institutional finance. The suitable source depends on cost, risk, control, duration and availability.",
    "domain": "business_studies",
    "status": "verified_trained"
  },
  {
    "id": "fin_tr_28_28",
    "question": "What is working capital?",
    "answer": "Working capital commonly refers to current assets minus current liabilities. It represents the short-term funds available to support day-to-day operations. Positive working capital may support liquidity, but its adequacy depends on the business model and the speed at which inventory and receivables turn into cash.",
    "domain": "business_studies",
    "status": "verified_trained"
  },
  {
    "id": "fin_tr_29_29",
    "question": "Explain the difference between fixed capital and working capital.",
    "answer": "Fixed capital is invested in long-term assets such as land, buildings and machinery used over several years. Working capital is used to meet short-term operating needs such as inventory, wages and receivables. Both are necessary for business operations.",
    "domain": "business_studies",
    "status": "verified_trained"
  },
  {
    "id": "fin_tr_30_30",
    "question": "Calculate simple interest on ₹10,000 at 8% per annum for 2 years.",
    "answer": "Simple Interest = Principal × Rate × Time ÷ 100 = ₹10,000 × 8 × 2 ÷ 100 = ₹1,600. Amount = Principal + Interest = ₹11,600, assuming an annual simple-interest rate and no fees.",
    "domain": "finance",
    "status": "verified_trained"
  },
  {
    "id": "fin_tr_31_31",
    "question": "Calculate the future value of ₹10,000 invested at 10% annual compound interest for 2 years.",
    "answer": "Future Value = Principal × (1 + Rate)^Time = ₹10,000 × (1.10)^2 = ₹12,100. Compound interest earned = ₹12,100 − ₹10,000 = ₹2,100. This assumes annual compounding and no taxes or fees.",
    "domain": "finance",
    "status": "verified_trained"
  },
  {
    "id": "fin_tr_32_32",
    "question": "What is diversification in investing?",
    "answer": "Diversification means spreading investments across different assets, sectors or issuers rather than relying on a single holding. It can reduce the impact of a poor result in one investment, but it does not eliminate market risk or guarantee a profit.",
    "domain": "finance",
    "status": "verified_trained"
  },
  {
    "id": "fin_tr_33_33",
    "question": "What is the difference between a share and a bond?",
    "answer": "A share represents ownership in a company and may provide voting rights and dividends, which are not guaranteed. A bond is a debt instrument under which the issuer generally promises interest payments and repayment of principal according to its terms. Shares and bonds have different risks and legal claims.",
    "domain": "finance",
    "status": "verified_trained"
  },
  {
    "id": "fin_tr_34_34",
    "question": "What is a mutual fund's Net Asset Value (NAV)?",
    "answer": "NAV per unit is generally calculated as (total value of scheme assets minus liabilities) divided by the number of units outstanding. It represents the per-unit value of the scheme's net assets at the applicable valuation point. NAV alone does not indicate whether a fund is suitable or inexpensive.",
    "domain": "finance",
    "status": "verified_trained"
  },
  {
    "id": "fin_tr_35_35",
    "question": "Explain the price-to-earnings ratio.",
    "answer": "The price-to-earnings (P/E) ratio is generally calculated as market price per share divided by earnings per share (EPS). It indicates how much investors are paying for each unit of reported earnings. It should be interpreted with growth, risk, accounting quality, industry context and the source period for earnings.",
    "domain": "finance",
    "status": "verified_trained"
  },
  {
    "id": "fin_tr_36_36",
    "question": "A company has net profit after tax of ₹2,00,000 and 20,000 ordinary shares. Calculate basic earnings per share, assuming no preference dividend.",
    "answer": "Basic EPS = (Profit attributable to ordinary shareholders) ÷ Weighted average ordinary shares = ₹2,00,000 ÷ 20,000 = ₹10 per share. This simplified calculation assumes the share count was constant throughout the period and there are no preference dividends.",
    "domain": "finance",
    "status": "verified_trained"
  },
  {
    "id": "fin_tr_37_37",
    "question": "What is the difference between saving and investing?",
    "answer": "Saving usually means setting money aside in relatively accessible, lower-risk forms for short-term needs or emergencies. Investing means putting money into assets with the aim of achieving longer-term returns, while accepting that values can rise or fall. The choice depends on time horizon, liquidity needs and risk capacity.",
    "domain": "finance",
    "status": "verified_trained"
  },
  {
    "id": "fin_tr_38_38",
    "question": "What is the time value of money?",
    "answer": "The time value of money is the principle that a sum of money available today is generally worth more than the same nominal sum in the future because today's money can potentially earn a return and because inflation and uncertainty affect future purchasing power.",
    "domain": "finance",
    "status": "verified_trained"
  },
  {
    "id": "fin_tr_39_39",
    "question": "What is a balance sheet?",
    "answer": "A balance sheet is a financial statement that reports an entity's assets, liabilities and equity at a specific date. It follows the relationship Assets = Liabilities + Equity. It is a snapshot of financial position, not a record of performance over an entire period.",
    "domain": "finance",
    "status": "verified_trained"
  },
  {
    "id": "fin_tr_40_40",
    "question": "What is cash flow, and why can profit differ from cash flow?",
    "answer": "Cash flow is the movement of cash and cash equivalents into and out of a business. Profit is measured using accounting recognition rules and may include credit sales, accrued expenses and non-cash items such as depreciation. Therefore, a profitable business can still face cash shortages.",
    "domain": "finance",
    "status": "verified_trained"
  },
  {
    "id": "fin_tr_41_41",
    "question": "What is the difference between a primary market and a secondary market?",
    "answer": "The primary market is where securities are issued to investors for the first time, with funds generally going to the issuer. The secondary market is where existing securities are traded between investors. Secondary-market trades generally do not provide new issue proceeds to the company.",
    "domain": "finance",
    "status": "verified_trained"
  },
  {
    "id": "fin_tr_42_42",
    "question": "What does liquidity mean in finance?",
    "answer": "Liquidity is the ability to meet obligations when they fall due or, for an asset, the ability to convert it into cash quickly without a substantial loss in value. Liquidity can refer to a company's short-term financial position or to the tradability of an investment.",
    "domain": "finance",
    "status": "verified_trained"
  },
  {
    "id": "fin_tr_43_43",
    "question": "Explain the difference between risk and return.",
    "answer": "Return is the gain or loss on an investment over a period. Risk refers to uncertainty about the outcome, including the possibility of losing some or all of the amount invested. Higher expected return may involve higher risk, but higher risk does not guarantee higher return.",
    "domain": "finance",
    "status": "verified_trained"
  },
  {
    "id": "fin_val_1_1",
    "question": "A business has assets of ₹2,50,000 and liabilities of ₹90,000. Calculate capital.",
    "answer": "Capital = Assets − Liabilities = ₹2,50,000 − ₹90,000 = ₹1,60,000.",
    "domain": "accountancy",
    "status": "held_out_eval"
  },
  {
    "id": "fin_val_2_2",
    "question": "Sales are ₹1,50,000, sales returns are ₹5,000 and cost of goods sold is ₹95,000. Calculate gross profit.",
    "answer": "Net Sales = ₹1,50,000 − ₹5,000 = ₹1,45,000. Gross Profit = Net Sales − Cost of Goods Sold = ₹1,45,000 − ₹95,000 = ₹50,000.",
    "domain": "accountancy",
    "status": "held_out_eval"
  },
  {
    "id": "fin_val_3_3",
    "question": "Current assets are ₹75,000 and current liabilities are ₹50,000. Calculate the current ratio.",
    "answer": "Current Ratio = ₹75,000 ÷ ₹50,000 = 1.5:1.",
    "domain": "accountancy",
    "status": "held_out_eval"
  },
  {
    "id": "fin_val_4_4",
    "question": "Find the mean of 5, 10, 15 and 30.",
    "answer": "Mean = (5 + 10 + 15 + 30) ÷ 4 = 60 ÷ 4 = 15.",
    "domain": "economics",
    "status": "held_out_eval"
  },
  {
    "id": "fin_val_5_5",
    "question": "If price falls by 5% and quantity demanded rises by 15%, calculate price elasticity using the percentage method.",
    "answer": "Price Elasticity = 15% ÷ −5% = −3. The absolute value is 3, indicating elastic demand under the percentage method.",
    "domain": "economics",
    "status": "held_out_eval"
  },
  {
    "id": "fin_val_6_6",
    "question": "State any four factors that influence the choice of source of finance.",
    "answer": "Four factors are: cost of finance, risk involved, effect on ownership and control, and the time period for which funds are required. Other factors include flexibility, cash-flow position and availability.",
    "domain": "business_studies",
    "status": "held_out_eval"
  },
  {
    "id": "fin_val_7_7",
    "question": "A deposit of ₹20,000 earns 5% simple interest for 3 years. Calculate the maturity amount.",
    "answer": "Simple Interest = ₹20,000 × 5 × 3 ÷ 100 = ₹3,000. Maturity Amount = ₹20,000 + ₹3,000 = ₹23,000.",
    "domain": "finance",
    "status": "held_out_eval"
  },
  {
    "id": "fin_val_8_8",
    "question": "A company has current assets of ₹2,40,000, inventory of ₹80,000 and current liabilities of ₹1,00,000. Calculate the quick ratio using the formula (current assets − inventory) ÷ current liabilities.",
    "answer": "Quick Assets = ₹2,40,000 − ₹80,000 = ₹1,60,000. Quick Ratio = ₹1,60,000 ÷ ₹1,00,000 = 1.6:1.",
    "domain": "finance",
    "status": "held_out_eval"
  },
  {
    "id": "fin_val_9_9",
    "question": "Explain why a high P/E ratio does not automatically mean a share is overpriced.",
    "answer": "A high P/E may reflect expectations of stronger future growth, lower perceived risk or temporary low earnings. It may also reflect overvaluation. It must be compared with relevant peers, growth prospects, business quality, risk and earnings reliability; the ratio alone cannot establish fair value.",
    "domain": "finance",
    "status": "held_out_eval"
  },
  {
    "id": "fin_val_10_10",
    "question": "A company reports accounting profit of ₹60,000, including depreciation expense of ₹8,000. Ignoring all other adjustments, explain the effect of depreciation on operating cash flow under the indirect method.",
    "answer": "Under the indirect method, depreciation is added back to accounting profit because it is a non-cash expense. Starting with ₹60,000 profit, the simplified subtotal after this adjustment is ₹68,000 before considering working-capital changes, taxes and other adjustments. This is not necessarily the final operating cash flow.",
    "domain": "finance",
    "status": "held_out_eval"
  },
  {
    "id": "acc_csv_1",
    "question": "A firm purchased a machine for ₹1,00,000 on April 1, 2024, and spent ₹20,000 on its installation. Depreciation is charged at 10% p.a. under the Straight Line Method (SLM). Calculate depreciation for the year ending March 31, 2025.",
    "answer": "### Class 11 Accountancy (NCERT / Maharashtra Board) — Numerical Calculation & Journal Entry\n*Framework Source: NCERT Class 11 - Depreciation / Shaalaa Solutions*\n\n**1. How to Identify the Concept:**\nLook for keywords: 'purchased a machine', 'installation', 'depreciation %', 'Straight Line Method', and accounting period dates.\n\n**2. Concept & Rule Connection:**\nApply the Historical Cost Concept (installation costs are capitalized into asset cost) and SLM formula from Class 11 Accounting rules.\n\n**3. Step-by-Step Teacher Explanation:**\nStep 1: Calculate Total Cost of Asset = Purchase Price (₹1,00,000) + Installation Charges (₹20,000) = ₹1,20,000. Step 2: Apply SLM Formula = Total Cost × Rate of Depreciation = ₹1,20,000 × 10% = ₹12,000. Step 3: Journal Entry: Depreciation A/c Dr. ₹12,000 To Machinery A/c ₹12,000.\n\n**4. Final Answer:** **₹12,000**",
    "domain": "accountancy",
    "status": "verified_trained"
  },
  {
    "id": "acc_csv_2",
    "question": "A and B share profits in the ratio of 3:2. They admit C for 1/5th share in future profits. Calculate the new profit-sharing ratio.",
    "answer": "### Class 12 Accountancy (Partnership Accounts) — Ratio & Goodwill Adjustment\n*Framework Source: Maharashtra State Board / NCERT Class 12*\n\n**1. How to Identify the Concept:**\nLook for 'share profits in ratio', 'admit [Partner]', and 'new profit-sharing ratio' without any specific sacrifice clause.\n\n**2. Concept & Rule Connection:**\nUse Class 12 Reconstitution of Partnership rules: assume total profit = 1, deduct incoming partner's share, and distribute the remainder in the old ratio.\n\n**3. Step-by-Step Teacher Explanation:**\nStep 1: Let Total Profit = 1. Step 2: Remaining share after C's 1/5th share = 1 - 1/5 = 4/5. Step 3: A's New Share = 3/5 of 4/5 = 12/25. Step 4: B's New Share = 2/5 of 4/5 = 8/25. Step 5: C's Share = 1/5 = 5/25.\n\n**4. Final Answer:** **12 : 8 : 5**",
    "domain": "accountancy",
    "status": "verified_trained"
  },
  {
    "id": "acc_csv_3",
    "question": "Ravi and Kishan are partners sharing profits in the ratio of 3:2. They admit Mohan for a 1/4th share in future profits, which he acquires equally from Ravi and Kishan. Mohan brings in ₹40,000 as his share of goodwill in cash. Pass the necessary journal entries.",
    "answer": "### Partnership Accounts — Admission — Sacrificing Ratio & Goodwill Treatment\n*Framework Source: NCERT Class 12 / Maharashtra State Board*\n\n**1. How to Identify the Concept:**\nLook for 'admit [Partner]', 'acquires equally from', and 'brings in goodwill in cash'.\n\n**2. Concept & Rule Connection:**\nApply Class 12 Partnership Accounting rules: (1) Calculate Sacrificing Ratio from acquisition terms, and (2) Distribute premium for goodwill among sacrificing partners in sacrificing ratio.\n\n**3. Step-by-Step Teacher Explanation:**\nStep 1: Ravi sacrifices 1/8 and Kishan sacrifices 1/8. Sacrificing Ratio = 1:1. Step 2: Cash/Bank A/c Dr. ₹40,000 To Premium for Goodwill A/c ₹40,000. Step 3: Premium for Goodwill A/c Dr. ₹40,000 To Ravi's Capital A/c ₹20,000, To Kishan's Capital A/c ₹20,000.\n\n**4. Final Answer:** **Sacrificing Ratio = 1:1; Goodwill credited ₹20,000 each to Ravi and Kishan.**",
    "domain": "accountancy",
    "status": "verified_trained"
  },
  {
    "id": "acc_csv_4",
    "question": "At the time of admission of a new partner, machinery (book value ₹1,50,000) is found to be undervalued by 20%, and a provision for doubtful debts of 5% is to be created on debtors of ₹60,000. Calculate the net profit or loss on revaluation.",
    "answer": "### Partnership Accounts — Revaluation — Revaluation of Assets & Liabilities\n*Framework Source: NCERT Class 12 / Shaalaa Solutions*\n\n**1. How to Identify the Concept:**\nKeywords: 'undervalued by %', 'provision for doubtful debts', and 'revaluation'.\n\n**2. Concept & Rule Connection:**\nApply NCERT Revaluation Account rules: asset value increases are credited, provisions are debited. Undervalued by 20% means book value is 80% of true value.\n\n**3. Step-by-Step Teacher Explanation:**\nStep 1: True Value of Machinery = 1,50,000 / 0.80 = ₹1,87,500 (Gain of ₹37,500). Step 2: Provision for Doubtful Debts = ₹60,000 × 5% = ₹3,000 (Loss). Step 3: Net Revaluation Profit = ₹37,500 - ₹3,000 = ₹34,500.\n\n**4. Final Answer:** **₹34,500**",
    "domain": "accountancy",
    "status": "verified_trained"
  },
  {
    "id": "acc_csv_5",
    "question": "A company reports a Net Profit after Tax of ₹5,00,000. During the year, Depreciation charged was ₹80,000, Loss on Sale of Furniture was ₹15,000, Trade Receivables increased by ₹45,000, and Trade Payables increased by ₹20,000. Calculate Cash Flow from Operating Activities (Indirect Method).",
    "answer": "### Company Accounts & Cash Flow — Cash Flow from Operating Activities\n*Framework Source: NCERT Class 12 Part II / Screener / Moneycontrol*\n\n**1. How to Identify the Concept:**\nPresence of 'Net Profit', non-cash expenses ('Depreciation'), non-operating losses ('Loss on Sale'), and working capital changes ('Receivables/Payables increased').\n\n**2. Concept & Rule Connection:**\nConnect Class 12 AS-3 (Cash Flow Statement) rules with Screener/Moneycontrol cash flow analysis: add back non-cash charges, deduct current asset increases, add current liability increases.\n\n**3. Step-by-Step Teacher Explanation:**\nStep 1: Net Profit = ₹5,00,000. Step 2: Add Depreciation (₹80,000) and Loss on Sale (₹15,000) -> Operating Profit before WC = ₹5,95,000. Step 3: Less Increase in Receivables (-₹45,000), Add Increase in Payables (+₹20,000). Final Cash Flow = ₹5,70,000.\n\n**4. Final Answer:** **₹5,70,000**",
    "domain": "accountancy",
    "status": "verified_trained"
  },
  {
    "id": "acc_csv_6",
    "question": "Using Screener data, a manufacturing firm has Current Assets of ₹12,00,000 (including Inventory of ₹5,00,000) and Current Liabilities of ₹6,00,000. Evaluate its short-term liquidity using Current Ratio and Quick Ratio.",
    "answer": "### Financial Ratios & Valuation — Working Capital & Liquidity Health\n*Framework Source: Investopedia / Screener / Moneycontrol*\n\n**1. How to Identify the Concept:**\nKeywords: 'Current Assets', 'Inventory', 'Current Liabilities', 'Current Ratio', and 'Quick Ratio'.\n\n**2. Concept & Rule Connection:**\nCombine Class 12 Accounting Ratios formulas with Investopedia/Moneycontrol liquidity benchmarks (Ideal Current Ratio = 2:1; Ideal Quick Ratio = 1:1).\n\n**3. Step-by-Step Teacher Explanation:**\nStep 1: Current Ratio = 12,00,000 / 6,00,000 = 2.0 : 1. Step 2: Quick Assets = 12,00,000 - 5,00,000 = ₹7,00,000. Step 3: Quick Ratio = 7,00,000 / 6,00,000 = 1.17 : 1. Both ratios indicate healthy liquidity.\n\n**4. Final Answer:** **Current Ratio = 2:1, Quick Ratio = 1.17:1**",
    "domain": "accountancy",
    "status": "verified_trained"
  },
  {
    "id": "acc_csv_7",
    "question": "A newly listed company on the NSE has a promoter shareholding of 82% after its IPO. What regulatory requirement applies to this shareholding structure under SEBI norms?",
    "answer": "### Market Regulation & Compliance — Regulatory Rule & Investor Protection\n*Framework Source: SEBI Guidelines*\n\n**1. How to Identify the Concept:**\nKeywords: 'listed company', 'promoter shareholding %', and 'SEBI norms'.\n\n**2. Concept & Rule Connection:**\nCross-reference with SEBI Listing Regulations and Minimum Public Shareholding (MPS) rules.\n\n**3. Step-by-Step Teacher Explanation:**\nStep 1: SEBI mandates a Minimum Public Shareholding (MPS) of 25%, capping promoter holding at 75%. Step 2: At 82%, public shareholding is 18%, causing a 7% shortfall. Step 3: Promoters must dilute 7% within the stipulated timeframe.\n\n**4. Final Answer:** **Promoters must dilute at least 7% to comply with SEBI's 25% Minimum Public Shareholding mandate.**",
    "domain": "accountancy",
    "status": "verified_trained"
  }
];

const STOPWORDS = new Set([
  'a', 'an', 'the', 'is', 'are', 'was', 'were', 'am', 'be', 'been', 'being',
  'to', 'of', 'and', 'or', 'in', 'on', 'at', 'for', 'with', 'by', 'from', 'as',
  'into', 'about', 'what', 'which', 'who', 'whom', 'when', 'where', 'why', 'how',
  'can', 'could', 'would', 'should', 'will', 'do', 'does', 'did', 'have', 'has', 'had',
  'i', 'me', 'my', 'you', 'your', 'we', 'our', 'they', 'their', 'it', 'its',
  'this', 'that', 'these', 'those', 'there', 'here', 'tell', 'explain', 'give',
  'show', 'calculate', 'find', 'difference', 'between', 'please', 'aurix', 'jarvis',
  'hey', 'hi', 'hello', 'still', 'get', 'again', 'so', 'if', 'really', 'actually',
  'simple', 'term', 'terms', 'word', 'words', 'example'
]);

function normalizeToken(tok: string): string {
  if (tok.length > 4 && tok.endsWith('ies')) return tok.slice(0, -3) + 'y';
  if (tok.length > 3 && tok.endsWith('s') && !tok.endsWith('ss')) return tok.slice(0, -1);
  return tok;
}

function tokenizeMeaningful(text: string): string[] {
  const raw = text.toLowerCase().match(/[a-z0-9]+/g) || [];
  const filtered = raw
    .filter((t) => !STOPWORDS.has(t) && t.length > 1)
    .map(normalizeToken);
  return filtered.length > 0 ? filtered : raw;
}

function extractNumbers(text: string): number[] {
  const matches = text.match(/[-+]?\d[\d,]*\.?\d*/g) || [];
  return matches
    .map((m) => parseFloat(m.replace(/,/g, '')))
    .filter((n) => !Number.isNaN(n));
}

// Build OOV-Aware TF-IDF index at module load
const N_DOCS = TRAINED_PACK_DATA.length;
const DF = new Map<string, number>();
const DOC_TOKENS: string[][] = TRAINED_PACK_DATA.map((entry) => {
  const toks = tokenizeMeaningful(entry.question);
  new Set(toks).forEach((t) => DF.set(t, (DF.get(t) || 0) + 1));
  return toks;
});

const OOV_IDF = Math.log(1 + N_DOCS) + 1;
const IDF = new Map<string, number>();
DF.forEach((df, term) => {
  IDF.set(term, Math.log((1 + N_DOCS) / (1 + df)) + 1);
});

const DOC_VECTORS: Map<string, number>[] = DOC_TOKENS.map((tokens) => {
  const tf = new Map<string, number>();
  tokens.forEach((t) => tf.set(t, (tf.get(t) || 0) + 1));
  const vec = new Map<string, number>();
  let sqSum = 0;
  tf.forEach((count, term) => {
    const w = (1 + Math.log(count)) * (IDF.get(term) || OOV_IDF);
    vec.set(term, w);
    sqSum += w * w;
  });
  const norm = Math.sqrt(sqSum) || 1;
  vec.forEach((w, term) => vec.set(term, w / norm));
  return vec;
});

export function matchTrainedQuestion(
  query: string,
  priorContext: string = '',
  minScore: number = 0.56
): { entry: TrainedEntry; score: number } | null {
  const searchCandidate = (text: string): { entry: TrainedEntry; score: number } | null => {
    const qTokens = tokenizeMeaningful(text);
    if (qTokens.length === 0) return null;

    const qTf = new Map<string, number>();
    qTokens.forEach((t) => qTf.set(t, (qTf.get(t) || 0) + 1));

    const qVec = new Map<string, number>();
    let sqSum = 0;
    let inVocabCount = 0;

    qTf.forEach((count, term) => {
      const idf = IDF.get(term);
      const w = (1 + Math.log(count)) * (idf !== undefined ? idf : OOV_IDF);
      sqSum += w * w;
      if (idf !== undefined) {
        qVec.set(term, w);
        inVocabCount++;
      }
    });

    if (inVocabCount === 0) return null;
    const qNorm = Math.sqrt(sqSum) || 1;
    qVec.forEach((w, term) => qVec.set(term, w / qNorm));

    const allInVocab = inVocabCount === qTf.size && qTokens.length > 0;
    const qNums = extractNumbers(text);
    let bestIdx = -1;
    let bestScore = 0;

    for (let i = 0; i < N_DOCS; i++) {
      let dot = 0;
      const dVec = DOC_VECTORS[i];
      qVec.forEach((qw, term) => {
        const dw = dVec.get(term);
        if (dw !== undefined) dot += qw * dw;
      });
      let effScore = dot;
      if (allInVocab && qTokens.length <= 3) {
        const docTokSet = new Set(DOC_TOKENS[i]);
        const overlap = qTokens.filter((t) => docTokSet.has(t)).length;
        if (overlap === qTokens.length) {
          effScore = Math.max(effScore, 0.72 + 0.28 / Math.max(1, docTokSet.size));
        }
      }
      if (effScore > bestScore) {
        const entryNums = extractNumbers(TRAINED_PACK_DATA[i].question);
        if (entryNums.length > 0 && qNums.length > 0 && JSON.stringify(entryNums) !== JSON.stringify(qNums)) {
          continue;
        }
        bestScore = effScore;
        bestIdx = i;
      }
    }

    if (bestIdx >= 0 && bestScore >= minScore) {
      return { entry: TRAINED_PACK_DATA[bestIdx], score: bestScore };
    }
    return null;
  };

  const direct = searchCandidate(query);
  if (direct) return direct;

  if (priorContext.trim()) {
    const contextual = searchCandidate(`${priorContext} ${query}`);
    if (contextual && contextual.score >= Math.max(minScore, 0.58)) return contextual;
  }

  return null;
}
