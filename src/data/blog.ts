import type { Block, Faq, Quiz } from "./guides/types";
import { DAY_2026_12_29 } from "./posts/2026-12-29";
import { DAY_2026_12_30 } from "./posts/2026-12-30";
import { DAY_2026_12_31 } from "./posts/2026-12-31";
import { DAY_2027_01_02 } from "./posts/2027-01-02";

/* The blog: news and stories about how we make things. A guide answers a question people search for and stays (data/guides); a post tells what we did and what we learned.
   Rules as for the guides: only what really happened, numbers only when we measured them, never that Clinko pays money for coins, nothing about users or income.
   A post should answer its subject completely: a flow, a table, something to try out (components/demos), and the questions people ask.
   Newest first. New posts go into data/posts, one file for each day, which is then put in front of POSTS. Each needs a cover in components/blog.tsx; the list, the footer and the sitemap follow by themselves. */

export type Topic = "Making apps" | "Clinko" | "Arrow Puzzle" | "Websites";

export type Post = {
  slug: string;
  /** Short name for the footer */
  name: string;
  topic: Topic;
  /** The title in search results (about 60 characters) and the one on the page. */
  title: string;
  heading: string;
  description: string;
  short: string;
  published: string;
  updated: string;
  blocks: Block[];
  faq?: Faq[];
  quiz?: Quiz;
  /** What the page offers at its end */
  end: "clinko" | "arrow" | "project";
};

const day = { published: "2026-12-28", updated: "2026-12-28" };

export const POSTS: Post[] = [
  ...DAY_2027_01_02,
  ...DAY_2026_12_31,
  ...DAY_2026_12_30,
  ...DAY_2026_12_29,
  {
    slug: "google-play-12-testers-14-days",
    name: "12 testers for 14 days",
    topic: "Making apps",
    ...day,
    title: "Google Play Closed Testing: 12 Testers for 14 Days, Explained",
    heading: "12 testers for 14 days: how Google Play's closed test really works",
    description: "New personal developer accounts need 12 testers for 14 days in a row before an app can go live on Google Play. What counts, what doesn't, and how to plan it.",
    short: "If your personal developer account is newer than 13 November 2023, your app can't go straight to everybody. At least 12 people have to stay in a closed test for 14 days in a row first. Our second app, Arrow Puzzle, is in that stage right now, so here is the rule without the myths.",
    quiz: [
      { q: "How many people have to stay in your closed test?", options: ["100", "20", "12"], right: 2, why: "It was 20 when the rule was announced. Today it is 12, for 14 days in a row.", to: "Who has to do it" },
      { q: "40 people are on your list, 9 have joined. How many testers do you have?", options: ["9", "40", "49"], right: 0, why: "A name on a list is an invitation. Somebody counts from the moment they press the button.", to: "\"Joined\" is a step many people miss" },
      { q: "You already ran an internal test with 12 people. Does it count?", options: ["Yes, a test is a test", "No, it has to be the closed test"], right: 1, why: "The internal test is for trying things out quickly. Only the closed test opens the way to production.", to: "Internal, closed or open: three tests, three jobs" },
      { q: "Twelve testers stayed for 14 days, but hardly opened the app. And now?", options: ["Google can ask for more testing", "All good, the number is right"], right: 0, why: "Too little use is one of the two reasons Google names for sending an application back.", to: "Why an application gets sent back" },
    ],
    blocks: [
      { facts: [{ v: "12", t: "testers at least, opted in at the same time" }, { v: "14", t: "days in a row for each of them" }, { v: "7", t: "days or less is the usual wait for Google's answer" }, { v: "$25", t: "for the developer account, paid once" }] },
      { h: "The whole way, from the first upload to the store" },
      { p: "Most of the confusion comes from looking at the 14 days alone. They are one part of a longer way, and the parts around them are the ones that surprise people. This is the way as Google describes it, and as we are walking it with [Arrow Puzzle](/products/arrow-puzzle)." },
      {
        flow: [
          { t: "Set up the app", d: "Store page, content rating, target age, data safety, privacy policy" },
          { t: "Internal test", d: "Up to 100 people, builds arrive within minutes. Optional, and worth it" },
          { t: "Closed test", d: "At least 12 people have to join. This is the test that counts" },
          { t: "14 days in a row", d: "The clock runs for each tester separately" },
          { t: "Apply for production", d: "A form with three parts about the test, the app and what you changed" },
          { t: "Production", d: "After Google's yes you can publish for everybody" },
        ],
        title: "From the first upload to the store",
        loop: "If Google finds that the test was too small or too quiet, you test for longer and apply again.",
      },
      { h: "Who has to do it", hook: "Not every account. A date in 2023 decides." },
      { p: "Google's page speaks of [personal developer accounts created after 13 November 2023](https://support.google.com/googleplay/android-developer/answer/14151465?hl=en). Until the test is done, the production track in the Play Console stays closed, and so does pre-registration. The page says nothing about accounts of organisations." },
      { p: "When the rule was announced it asked for 20 testers. Today it is 12. Many articles and videos still show the old number, so check the date of what you read." },
      { h: "What counts and what doesn't", hook: "Six situations. Decide yourself, then see the reason." },
      { p: "Six situations that people ask about all the time. Decide first, then read the reason." },
      {
        guess: [
          { t: "12 people have joined and stay for 14 days", yes: true, why: "This is exactly what the rule asks for." },
          { t: "12 people joined, two left after a week", yes: false, why: "Whoever leaves before the 14 days are over doesn't count. Ten are left." },
          { t: "Somebody left and joined again: the days from before", yes: false, why: "The days have to be in a row, so theirs start again from the beginning." },
          { t: "40 people are on your email list, 9 have joined", yes: false, why: "A name on a list is an invitation, not a tester." },
          { t: "12 testers in the internal test", yes: false, why: "It has to be the closed test." },
          { t: "An open test instead of the closed one", yes: false, why: "Open testing needs production access first, so it isn't even possible yet." },
        ],
        title: "Does it count?",
        yes: "Counts",
        no: "Doesn't count",
      },
      { p: "The easiest way to understand the rule is to break it. Here are your testers. Send some of them home and watch the number." },
      { demo: "testers", title: "What happens when somebody leaves?", text: "This shows the counting only. Google also looks at whether people really used the app, and no counter can show that." },
      {
        split: [
          { h: "\"Joined\" is a step many people miss", hook: "An address on your list is not a tester. One button makes the difference." },
          { p: "Somebody is a tester when they have opened your test link with the Google account you invited **and** pressed the button to become a tester. Being on your list is not enough. Installing the app some other way isn't either." },
          { p: "This is where most of the time gets lost. People open the link with their work account, see an error and give up without telling you. So send the link together with one sentence: which account, which button, and \"write to me when you see the word tester\"." },
        ],
        beside: {
          flow: [
            { t: "You add the email address", d: "Or a Google Group" },
            { t: "They open the opt-in link", d: "With that same Google account" },
            { t: "They press the button", d: "Now they are testers, and day one begins" },
            { t: "They install from Google Play", d: "The normal store page, with a note that it is a test version" },
          ],
          title: "How a person becomes a tester",
        },
      },
      { h: "Internal, closed or open: three tests, three jobs", hook: "Only one of the three opens the door to the store." },
      {
        table: {
          head: ["", "Internal test", "Closed test", "Open test"],
          rows: [
            ["Who can join", "Up to 100 people you name", "People on your lists or in your Google Groups", "Everybody, from the store page"],
            ["Good for", "Does the app start at all?", "Two weeks of real use", "Large numbers before the launch"],
            ["What it needs", "Nothing, you can start at once", "The complete app setup", "Production access"],
            ["Opens production?", "No", "**Yes**", "No"],
            ["Paid apps", "Free for testers", "Testers have to buy the app", "Testers have to buy the app"],
          ],
        },
      },
      { p: "The numbers come from [Google's page about test tracks](https://support.google.com/googleplay/android-developer/answer/9845334?hl=en). An email list can hold up to 2,000 people, and a Google Group has no limit at all. A group is also easier to look after: people join by themselves and you don't have to type addresses." },
      { p: "Two more things from the same page that calm people down. What your testers write is private and doesn't touch your public rating. And after the very first release the opt-in link can need several hours until it works, so don't invite everybody in the first minute." },
      { h: "Plan your own dates", hook: "Move three sliders and see the day your app could be out." },
      { p: "Choose a first day and move the sliders to what is realistic for you. The only number that can't be moved is the 14." },
      { demo: "planner", title: "When could your app be in the store?", text: "The review times are assumptions you can change. Google says the answer to the application usually comes within seven days, and sometimes takes longer." },
      { h: "Where to find 12 people", hook: "Your family is good for the first five. Then it gets harder." },
      { p: "Friends and family are the first idea, and a good one for the first five. After that it gets harder, because an aunt who tests a budget app out of love opens it once. Look for people who have the problem your app solves." },
      {
        list: [
          "**People from the subject.** A running club for a running app, a teacher for a school app. They complain about the right things.",
          "**Your existing customers,** if the app belongs to a business. Ask the ones who already write to you.",
          "**Other developers in the same situation.** Many test each other's apps. Fair, as long as both really open the app.",
          "**A small group around your first app.** If you already have users somewhere, five of them are worth more than fifty strangers.",
        ],
      },
      { note: "Be careful with offers of \"12 testers for a few dollars\". Accounts that join and never open the app are exactly what Google looks for in your answers. Real people are slower to find, and they tell you something.", warn: true },
      { h: "How to run the two weeks", hook: "Why 15 testers are safer than 12, and what to write on day five." },
      {
        steps: [
          "**Invite more than 12.** People change phones, forget, or leave. With 15 to 20 one lost tester doesn't cost you two weeks.",
          "**Tell them what to do.** \"Please test\" gets you nothing. \"Play three levels, then try to sign out\" gets you answers.",
          "**Give them one place to write to.** A mail address or a group. Testers can also send private feedback through Google Play.",
          "**Write once in the middle.** One friendly message on day five or six, with a question. It wakes up the quiet ones.",
          "**Ship at least one update.** Google asks later what you changed because of the test. A real answer is easier than an invented one.",
          "**Write down what you hear,** with the date. You will need it for the form at the end.",
        ],
      },
      { h: "What Google asks at the end", hook: "A form with three parts, and sentences that say something." },
      { p: "When the 14 days are over, the button \"Apply for production\" in the dashboard opens a form with three parts. Good answers are short and specific. Here is what each part wants to know, and the kind of sentence that helps." },
      {
        table: {
          head: ["Part of the form", "What it asks", "A sentence that says something"],
          rows: [
            ["Your closed test", "How easy it was to find testers, what they did in the app, what they told you and how you collected it", "\"16 people joined, 13 opened the app on most days. They wrote to us in a group.\""],
            ["Your app", "Who it is for, what makes it worth having, roughly how many installs you expect in the first year", "\"For people who like short logic puzzles without a clock.\""],
            ["Ready for production", "What you changed after the test, and how you decided that it is good enough", "\"Two testers lost their level after a restart. Fixed in 1.0.1, nobody has seen it since.\""],
          ],
        },
      },
      { p: "The sentences are examples, please don't copy them. Google writes that the answers about your app are not shown in the store and don't change how visible it is." },
      { h: "Why an application gets sent back", hook: "The number can be right and the answer still no." },
      { p: "Google names two reasons for more testing: fewer than 12 testers who were opted in, or testers who hardly used the app. The second one surprises people, because the number was right. That is why quiet testers are a real risk and why the message in the middle of the two weeks matters." },
      { h: "Two things that catch many first releases", hook: "Sign-in works at home and fails in the store. Here is why." },
      {
        versus: [
          { t: "Sign-in works at home, not from the store", bad: true, list: ["Google Play [signs your app again with its own key](https://support.google.com/googleplay/android-developer/answer/9842756?hl=en).", "If you use Google sign-in, the fingerprint of that key has to be registered too. [The whole story and the fix](/blog/google-sign-in-fails-play-store-version).", "You only notice it with the version from the store, on a phone that never saw your own build."] },
          { t: "A login nobody can pass", bad: true, list: ["If your app needs an account, Google's reviewers need a way in.", "Give them working test details in the Play Console.", "Without them the review stops at the first screen."] },
        ],
      },
      { h: "Checklist before you press the button", hook: "Six things to tick off." },
      {
        check: [
          "At least 12 people have been in the closed test for the last 14 days, better a few more.",
          "Most of them opened the app more than once.",
          "You have shipped at least one update, and you can say what it fixed.",
          "Signing in works with the version from Google Play.",
          "The privacy policy, the data safety form and the app tell the same story.",
          "If people can create an account, they can also [delete it](https://support.google.com/googleplay/android-developer/answer/13327111?hl=en), in the app and on a web page.",
        ],
      },
    ],
    faq: [
      { q: "Is it 12 or 20 testers?", a: "12. It was 20 when the rule was announced in 2023, and Google has lowered it since." },
      { q: "Do the 14 days start again if one tester leaves?", a: "Not for the others. What counts is that at least 12 people have been in the test for the last 14 days in a row when you apply. If you have more than 12, one person leaving changes nothing." },
      { q: "Can I put out updates during the 14 days?", a: "Yes, and you should. Fixing what testers report is what the test is for, and the form asks about it." },
      { q: "Do testers have to open the app every day?", a: "Google gives no number of days. It writes that too little use during the test is a reason to ask for more testing. So aim for people who come back several times." },
      { q: "Can I use a Google Group instead of email addresses?", a: "Yes. A group has no size limit, and everybody in it can join the test. They have to be in the group before they open the opt-in link." },
      { q: "Why does my opt-in link not work?", a: "After the first release it can take several hours. If it still fails, look at two things: is the release really published, and does the person use the Google account you invited?" },
      { q: "Do company accounts need 12 testers too?", a: "The rule on Google's page is about personal accounts created after 13 November 2023. It doesn't mention accounts of organisations. The page can change, so read it before you plan." },
      { q: "How long does it take from the first upload to the store?", a: "Count on three to four weeks: a few days to set everything up and be reviewed, 14 days of testing, and up to a week for the application." },
    ],
    end: "project",
  },
  {
    slug: "clinko-plinko-or-cliniko",
    name: "Clinko, Plinko or Cliniko?",
    topic: "Clinko",
    ...day,
    title: "Clinko, Plinko or Cliniko? Three Names, Three Different Things",
    heading: "Clinko, Plinko or Cliniko? Why search engines mix them up",
    description: "Clinko is a free rewards app by AKgroupz, Plinko is a falling-chip game from American TV, Cliniko is software for clinics. How to tell them apart and find ours.",
    short: "Clinko is our free rewards app for Android. Plinko is a game with falling chips from an American TV show. Cliniko is software that clinics use for their appointments. One letter apart, and nothing to do with each other.",
    quiz: [
      { q: "Which one is software for clinics?", options: ["Clinko", "Cliniko", "Plinko"], right: 1, why: "Cliniko, with an i after the n, comes from Australia. We have nothing to do with it.", to: "Three names side by side" },
      { q: "A chip falls through twelve rows of pegs. How often does it land at the very left edge?", options: ["1 time in 13", "1 time in 100", "1 time in 4,096"], right: 2, why: "It would have to bounce to the left twelve times in a row.", to: "What Plinko is, and why the middle wins" },
      { q: "How old is the idea behind the pegs?", options: ["From 1874", "From a TV show in 1983"], right: 0, why: "Francis Galton showed a board like that in 1874. The TV game followed more than a hundred years later.", to: "What Plinko is, and why the middle wins" },
      { q: "Is there a Plinko game inside Clinko?", options: ["Yes", "No"], right: 1, why: "None of our nine games drops a chip through pegs.", to: "Is there Plinko inside Clinko?" },
    ],
    blocks: [
      {
        pick: [
          { label: "A free app with quick games", title: "That is Clinko, and it is ours", text: "Nine small games, coins to collect, and rewards to choose from in the app. Free, for Android, for people aged 18 and over. [Here is how it works](/products/clinko/how-it-works)." },
          { label: "Chips that fall through pegs", title: "That is Plinko", text: "A game from the American TV show The Price Is Right. Further down you can drop some chips yourself and see why most of them end in the middle." },
          { label: "The login of my clinic", title: "That is Cliniko, with an i after the n", text: "Software for physiotherapists, psychologists and other health practices, from Australia. You will find it at [cliniko.com](https://www.cliniko.com/). We have nothing to do with it." },
          { label: "A puzzle ball game", title: "Then you may mean another Clinko", text: "Another developer has made a ball game in the style of pachinko with the same name. It isn't ours. Look at the name of the developer under the title in the store." },
        ],
        ask: "What are you looking for?",
      },
      { h: "Three names side by side" },
      {
        table: {
          head: ["Name", "What it is", "Who makes it", "What it costs"],
          rows: [
            ["**Clinko**", "A free Android app with nine quick games. You collect coins and choose from the rewards shown in the app", "[AKgroupz](/about), India", "Nothing. It is paid for by advertising"],
            ["**Plinko**", "A game in which a chip falls through rows of pegs. It started [on The Price Is Right on 3 January 1983](https://en.wikipedia.org/wiki/List_of_The_Price_Is_Right_pricing_games)", "The makers of the show. Many online casinos use the name for games of their own", "Nothing on TV. In a casino you play for a stake"],
            ["**Cliniko**", "[Practice management software](https://www.cliniko.com/) for clinics and health practitioners: appointments, notes, invoices", "Red Guava, started in Melbourne, Australia", "A monthly subscription after a free trial"],
          ],
        },
      },
      { h: "Why the search engine \"corrects\" you", hook: "It means well. It just knows the other two better." },
      { p: "Type the name of our app into a search box and there is a good chance it gets changed. The search engine means well. The other two names are older and are searched for far more often, and most people who type an unusual word have simply made a mistake. For somebody who only wants to find our app it is a nuisance." },
      {
        flow: [
          { t: "You type \"clinko\"", d: "A short, rare word" },
          { t: "It looks for neighbours", d: "Plinko and Cliniko are one letter away and far better known" },
          { t: "It guesses", d: "\"Showing results for…\" with the famous word" },
          { t: "You choose", d: "One tap on \"search instead for clinko\" brings the right results" },
        ],
        title: "What happens between your finger and the result, in short",
        loop: "The more people choose the word they typed, and the more pages explain it, the less often this happens.",
      },
      {
        split: [
          { h: "What Clinko is" },
          { p: "Clinko is a rewards app. You open it for a few minutes, turn a wheel, scratch a card, answer a quiz or play tic tac toe against the computer. That brings diamonds and coins. Diamonds start new rounds, coins are for the rewards on the Rewards tab. Rewards open country by country, India first." },
          { p: "There is a weekly leaderboard, a bonus for every day you come back, and nothing to buy. [All nine games and their rules](/products/clinko/games) are on one page." },
        ],
        beside: { pic: "clinko", alt: "The icon of the Clinko app by AKgroupz: a purple letter C with a diamond and a coin", text: "This is our icon. The letter C, a diamond and a coin." },
      },
      { h: "What Plinko is, and why the middle wins", hook: "Drop a chip yourself, then two hundred of them." },
      { p: "On television a contestant climbs up behind a tall board and lets a flat chip go. It bounces left and right on the pegs and lands in one of nine slots at the bottom. A player can win up to five chips, and the best slot, right in the middle, is worth 10,000 dollars." },
      { p: "The idea behind the pegs is much older. In 1874 the English scientist Francis Galton showed a board full of nails with little balls running through it, [the Galton board](https://en.wikipedia.org/wiki/Galton_board). At each nail a ball goes left or right, like a coin that is tossed. One ball lands anywhere. A few hundred always build the same hill." },
      { demo: "plinko", title: "Drop a chip, then two hundred", text: "Twelve rows of pegs, thirteen slots. This is maths to watch: no points, no prize, nothing to win. The real board on TV has a different number of rows and slots." },
      { p: "Why a hill? Because there are many ways to the middle and very few to the edge. To reach the slot on the far left, a chip has to go left twelve times in a row." },
      {
        table: {
          head: ["Slot", "Ways that lead there", "Chance"],
          rows: [
            ["The one in the middle", "924 of 4,096", "about 1 in 4"],
            ["The three in the middle together", "2,508 of 4,096", "about 6 in 10"],
            ["One place from the edge", "12 of 4,096", "1 in 341"],
            ["The very edge", "1 of 4,096", "1 in 4,096"],
          ],
        },
      },
      { p: "That is also why the highest prizes of online versions stand at the edges: a chip hardly ever gets there." },
      { h: "Is there Plinko inside Clinko?" },
      { p: "No. None of our nine games drops a chip through pegs. You will find a wheel, scratch cards, a daily quiz, tic tac toe, balloons, dice, a coin to flip, a number to guess, and little stories about your future." },
      {
        versus: [
          { t: "Clinko, our app", list: ["Nothing to pay in, nothing to buy", "Several kinds of games, two of them with skill or knowledge", "Paid for by advertising", "What you can lose is a little time"] },
          { t: "Plinko in an online casino", bad: true, list: ["You put money in before you play", "One game, and it is luck only", "Paid for by the stakes of the players", "What you can lose is your money"] },
        ],
      },
      { h: "How to find the right one" },
      {
        steps: [
          "Search for **Clinko by AKgroupz**, or for **Clinko rewards app**. The second word tells the search engine what you mean.",
          "If the page says \"Showing results for…\" with another name, choose the line under it that searches for what you typed.",
          "Or skip the search: [this is the page of Clinko in Google Play](https://play.google.com/store/apps/details?id=com.clinko.app).",
          "Check the address. It ends with **com.clinko.app**.",
        ],
      },
      { note: "An app that comes as a file from a chat group is not from us, whatever its icon looks like. We only publish through Google Play.", warn: true },
      { h: "Will this get better?", hook: "Bit by bit, and there is a lesson in it for your own product name." },
      { p: "Bit by bit. Search engines learn a name when enough pages explain it clearly and enough people look for it. That is one reason why we write \"Clinko by AKgroupz\" on our own pages, although it sounds a little stiff. If you talk about the app somewhere, those two extra words help the next person to find it." },
      { p: "And if you are looking for a name for your own product: type it into a search engine before you fall in love with it. If the first page is about something else, you will be explaining yourself for years. We speak from experience." },
    ],
    faq: [
      { q: "Is Clinko the same as Plinko?", a: "No. Clinko is a rewards app with nine different games. Plinko is one game, with a chip that falls through pegs. Only the names sound alike." },
      { q: "Is Clinko a gambling app?", a: "No. You can't pay in, there is no stake and nothing to buy. You play free games, see ads and collect coins for the rewards shown in the app. It is for people aged 18 and over." },
      { q: "I am looking for the login of my clinic. Am I right here?", a: "No, you are looking for Cliniko, with an i after the n. That is a different company." },
      { q: "Is Clinko real?", a: "Yes, it is on Google Play and made by AKgroupz. [How to check that yourself](/products/clinko/is-clinko-real)." },
      { q: "Is there a Clinko app for iPhone?", a: "Not at the moment. Clinko is an Android app." },
      { q: "Can you influence where a Plinko chip lands?", a: "Hardly. Where you let it go moves the hill a little to the left or right, but every peg is a new toss of a coin." },
    ],
    end: "clinko",
  },
  {
    slug: "how-we-made-100-arrow-puzzle-boards",
    name: "Making 100 arrow boards",
    topic: "Arrow Puzzle",
    ...day,
    title: "How We Made 100 Arrow Puzzle Boards That Can Always Be Solved",
    heading: "How we made 100 puzzle boards, and why each one has a way out",
    description: "Behind the scenes of Arrow Puzzle: how a picture turns into a board, why building it backwards makes it solvable, and how we measure how hard a level is.",
    short: "Nobody drew the 4,536 arrows of our game by hand. We drew 100 pictures, and a small program filled them with arrows in an order that can always be undone. The hard part was not making boards. It was making them harder one small step at a time.",
    quiz: [
      { q: "What makes an arrow board hard?", options: ["Many arrows", "Few arrows that can leave"], right: 1, why: "With one free arrow among forty you search much longer than with twenty among sixty.", to: "What makes a board hard" },
      { q: "How do you make sure that a board can be solved?", options: ["Build it backwards", "Try random ones until one works"], right: 0, why: "Put in arrows that could leave right now, one after the other. Taken off in the opposite order, each one has a free way.", to: "Building it from the end" },
      { q: "Level 49 has 41 arrows. How many of them can leave at the start?", options: ["20", "9", "1"], right: 2, why: "Only one. Seven of our hundred levels begin like that.", to: "The boards that stand out" },
      { q: "Can one wrong decision ruin a board?", options: ["No, never", "Yes, then you start again"], right: 0, why: "An arrow that leaves only makes room. It never takes any.", to: "Building it from the end" },
    ],
    blocks: [
      { facts: [{ v: "100", t: "boards, each one a picture" }, { v: "4,536", t: "arrows on all of them together" }, { v: "33", t: "rounds in the longest chain, on Rook" }, { v: "0", t: "boards without a way out" }] },
      { h: "First, play one" },
      { p: "The rule takes one sentence: tap an arrow, and it leaves the board in the direction of its tip, if nothing stands in the way. These are real levels from [Arrow Puzzle](/products/arrow-puzzle). Drop is level 1, Fish is level 2. Galaxy is level 49, and only one of its 41 arrows can leave at the start." },
      { demo: "board", title: "Clear the board, or watch it being built", text: "The last button is the interesting one for this story. It shows the order in which our program put the arrows in.", use: { levels: [1, 2, 49] } },
      { h: "It starts with a picture", hook: "From an oval and a triangle to a fish full of arrows, in six steps." },
      { p: "Every level has the outline of a thing: a drop, a whale, a rocket, a castle. We describe each outline with simple shapes. A fish is an oval, a triangle for the tail and a small hole for the eye. Then we lay a grid over it, and every square inside the outline has to be covered by an arrow." },
      {
        flow: [
          { t: "Draw the outline", d: "Ovals, triangles and boxes, put together and cut out" },
          { t: "Lay a grid over it", d: "7 squares across for Drop, up to 20 for the big boards" },
          { t: "Fill it from the end", d: "One arrow after the other, each with a free way out" },
          { t: "Measure it", d: "How many taps would go wrong without looking?" },
          { t: "Keep the best one", d: "Hundreds of tries for each picture, one is chosen" },
          { t: "Check it again", d: "A second program solves every board on its own" },
        ],
        title: "From a drawing to a level",
      },
      { h: "Why random arrows don't work", hook: "Two arrows that point at each other, and the whole board is stuck." },
      { p: "The first idea everybody has is to throw arrows in at random and see whether the board can be solved. With ten arrows that works. With sixty nearly every random board is stuck somewhere: two arrows that point at each other are enough. You throw away one board after another, and the few that survive are the easy ones." },
      {
        split: [
          { h: "Building it from the end" },
          { p: "So we turned it round. The rule of the game is that an arrow may leave when nothing stands between its tip and the edge. The program begins with the empty picture and puts in one arrow that could leave right now. Then a second one that could leave if nothing but the first were there. Then a third, and so on, until the picture is full." },
          { p: "Take the arrows off in the opposite order, and each one has a free way at its moment. So the board has a solution, not because we checked it, but because of how it was made." },
        ],
        beside: { img: "/arrow-puzzle/levels/level-1.svg", wide: 262, high: 292, alt: "Level 1 of Arrow Puzzle, Drop: seven arrows with numbers that show an order that clears the board", text: "Level 1, Drop. The numbers show one order that works. Five of the seven arrows are free from the start." },
      },
      { p: "There is a second gift in this rule. An arrow that leaves only makes room, it never takes any. So a player can't ruin a board. Whatever you tap, if it could be solved before, it can be solved after. That is why the game has no \"undo\" button: there is nothing to undo." },
      { h: "What makes a board hard", hook: "The obvious answer is the number of arrows, and it is wrong." },
      { p: "The obvious answer is the number of arrows, and it is wrong. A board with 40 arrows of which 20 are free is a walk in the park. A board with 40 arrows and one single way to begin makes people stare at the screen." },
      { p: "So we count something else: **how many wrong taps would somebody make who taps without looking?** At every moment some arrows are free and the rest are not, so this can be worked out. A small example: five arrows are left and one of them is free. Tapping blindly you hit a wrong one twice on average before you find it. Add that up over the whole board and you have its difficulty in one number." },
      { p: "For each picture the program tries hundreds of ways to fill it. We keep the one that comes closest to the difficulty we want at that place, with one condition: every level has to be a little harder than the one before. No sudden walls, no boring stretch in the middle." },
      { demo: "levels", title: "All 100 levels, one column each", text: "Look at the three views one after the other. The wrong taps climb without a single step back. The number of arrows jumps up and down, and the number of free arrows shrinks. That is the difference between \"more\" and \"harder\"." },
      { h: "Ten lands in numbers", hook: "From 3 wrong taps in the deep sea to 971 in the golden castle." },
      {
        table: {
          head: ["Land and levels", "Arrows", "Free at the start", "Wrong taps without looking"],
          rows: [
            ["Deep sea, 1 to 10", "7 to 23", "5 to 16", "3 to 19"],
            ["Sunny island, 11 to 20", "15 to 32", "6 to 19", "21 to 43"],
            ["High hills, 21 to 30", "20 to 35", "5 to 18", "48 to 79"],
            ["Open sky, 31 to 40", "22 to 35", "2 to 11", "83 to 166"],
            ["Outer space, 41 to 50", "32 to 47", "1 to 9", "172 to 333"],
            ["Land of sweets, 51 to 60", "49 to 65", "1 to 6", "348 to 515"],
            ["Frozen land, 61 to 70", "55 to 69", "1 to 5", "520 to 639"],
            ["Dino valley, 71 to 80", "59 to 69", "1 to 6", "645 to 740"],
            ["Magic forest, 81 to 90", "65 to 77", "2 to 6", "751 to 849"],
            ["Golden castle, 91 to 100", "69 to 79", "2 to 5", "858 to 971"],
          ],
        },
      },
      { p: "Nobody plays without looking, of course. A player who follows each tip with the eye clears level 100 without a single mistake. The number doesn't say how often you will fail, it says how much the board punishes you for not looking." },
      {
        split: [
          { h: "The boards that stand out", hook: "The fullest one, the shortest one, and one with a chain of 33 rounds." },
          { list: ["**Fewest arrows:** level 1, Drop, with 7.", "**Most arrows:** level 95, Shield, with 79.", "**Only one free arrow at the start:** seven levels. The first of them is level 49, Galaxy.", "**Longest chain:** level 97, Rook. Take away everything that is free, look again, take away everything that is free now. On Rook you have to look 33 times."] },
        ],
        beside: { img: "/arrow-puzzle/levels/level-49.svg", wide: 622, high: 652, alt: "Level 49 of Arrow Puzzle, Galaxy: 41 arrows with numbers that show an order that clears the board", text: "Level 49, Galaxy. 41 arrows, and only number 1 can leave at the start." },
        flip: true,
      },
      { h: "A second program that trusts nobody", hook: "It gets the finished level and has to find the way out alone." },
      { p: "For our [level guide](/products/arrow-puzzle/levels) we wrote a second, separate program. It knows nothing about how the boards were made. It gets the finished level, finds an order by itself, and then taps it through once more like a player would. If a single arrow were stuck, it would stop with an error. All 100 levels came through." },
      { p: "It was worth it for another reason: the pictures in the guide are drawn from the same data as the game, so they can't be out of date." },
      { h: "One rule we don't break" },
      { p: "Once a level is out, it stays exactly as it is. When we went from 50 levels to 100, the first 50 were not touched, although we would do some of them differently today. People have cleared them, and a level that changes behind your back is not the level you beat." },
      { h: "If you want to make puzzles yourself", hook: "Five rules that also work for sliding blocks, knots and sorting games." },
      {
        steps: [
          "**Build from the solved end.** For sliding blocks, sorting games, knots and arrows alike: start with the finished state and walk backwards.",
          "**Find one number for \"hard\".** It doesn't have to be perfect. It has to put two boards in the right order.",
          "**Make many, keep few.** A computer makes a hundred boards while you drink your tea. Choosing is the real work.",
          "**Let another program check.** The one that built the board believes its own mistakes.",
          "**Then let a person play all of them.** Numbers don't notice that a board is ugly.",
        ],
      },
      { note: "Want to train your eye before the game is out? [Eight tips for arrow puzzles](/guides/how-to-solve-arrow-puzzles) work on every board of this kind, ours or not." },
    ],
    faq: [
      { q: "Are the levels of Arrow Puzzle made by AI?", a: "No. The pictures are ours, and the arrows are placed by a small program with fixed rules that we wrote. It doesn't learn or guess, it tries and measures." },
      { q: "Can a level be impossible to solve?", a: "No. Every board is built backwards from an empty one, so there is always at least one order that clears it. A second program has checked all 100." },
      { q: "Is there only one solution for each board?", a: "Usually there are very many. Whenever several arrows are free, you can take them in any order." },
      { q: "Why is a level with fewer arrows sometimes harder?", a: "Because the way out matters, not the size. With one free arrow among forty you search much longer than with twenty among sixty." },
      { q: "How many levels does Arrow Puzzle have?", a: "100, in ten lands with ten levels each. All of them are drawn in our [level guide](/products/arrow-puzzle/levels)." },
    ],
    end: "arrow",
  },
  {
    slug: "smooth-mobile-game-on-ordinary-phones",
    name: "A smooth mobile game",
    topic: "Arrow Puzzle",
    ...day,
    title: "Making a Mobile Game Run Smoothly on Ordinary Phones: 7 Lessons",
    heading: "Seven things that made our game smooth on ordinary phones",
    description: "What we changed in Arrow Puzzle to reach 60 frames per second on a mid-range phone and to cut its start-up work in half. With measured numbers.",
    short: "The first version of Arrow Puzzle looked good and stuttered. Nothing was wrong with the phone. We were asking it to do the same work again and again. These seven changes fixed it, and most of them help any app.",
    quiz: [
      { q: "How much time does a phone have for one picture, if a game should feel smooth?", options: ["About 16 milliseconds", "About 100 milliseconds", "Half a second"], right: 0, why: "60 pictures per second leave about 16 milliseconds for each one.", to: "Why 16 milliseconds decide everything" },
      { q: "A balloon floats far below the screen, where nobody sees it. What does it cost?", options: ["Nothing", "It is still work for the phone"], right: 1, why: "An invisible thing that moves is still work. It has to be switched off, not just hidden.", to: "2. What nobody sees costs nothing" },
      { q: "What can a phone move most easily?", options: ["Width and height", "Shadows", "Position and transparency"], right: 2, why: "The graphics chip does these two alone, even when the rest of the app is busy.", to: "3. Only move things in the two cheap ways" },
      { q: "Without internet our game needed more than 14 seconds to open. What was it doing?", options: ["Waiting for the server", "Drawing the map", "Loading the 3D board"], right: 0, why: "It asked the server who you are before it opened. Now it opens first and asks afterwards.", to: "6. Never wait for the internet to say hello" },
    ],
    blocks: [
      { facts: [{ v: "16 ms", t: "is all the time there is for one picture" }, { v: "2.5 → 1.2 s", t: "from opening the game to the map, on a slowed-down computer" }, { v: "8 → 0", t: "swipes with missing buttons, of 20 before and 13 after" }] },
      { h: "Why 16 milliseconds decide everything" },
      { p: "A phone screen shows 60 pictures per second when all goes well. That leaves about 16 milliseconds for each one. If the work for a picture takes longer, it doesn't come a little late. It misses its beat, the screen shows the old picture again, and your thumb feels it before your eye sees it." },
      { demo: "frames", title: "Make the lower arrow stutter", text: "Go from 16 to 17 milliseconds and watch what happens. One millisecond too much, and half of the pictures are gone. That is why \"almost fast enough\" feels so bad." },
      { p: "Google uses the same numbers when it looks at Android apps:" },
      {
        table: {
          head: ["What is measured", "Where it gets bad", "What you notice"],
          rows: [
            ["[A slow picture](https://developer.android.com/topic/performance/vitals/render)", "Longer than 16 ms", "Scrolling feels rough"],
            ["[A frozen picture](https://developer.android.com/topic/performance/vitals/render)", "Longer than 700 ms", "The app seems to hang"],
            ["[A slow game](https://developer.android.com/games/optimize/vitals/slow-session)", "More than a quarter of the pictures need over 50 ms", "The game feels like a slide show"],
            ["[A slow cold start](https://developer.android.com/google/play/vitals/launch-time)", "5 seconds or more", "People close it before it opens"],
          ],
        },
      },
      { h: "What we were up against", hook: "A tall world with waves, balloons and snow, and a phone that gave up." },
      {
        split: [
          { p: "The map of our game is one tall world: ten lands on top of each other, a hundred levels, and a snake that climbs from the sea floor to a golden castle. Waves move, balloons float, snow falls. On our computers it was lovely. On a normal phone it jerked with every swipe." },
          { p: "The obvious suspect was the phone. It was innocent. That is the lesson before the seven: don't guess. Slow the computer down, record what it does, and look for the longest bar." },
        ],
        beside: { pic: "land-1", alt: "A part of the map of Arrow Puzzle: the deep sea with corals, a jellyfish and a path with levels", back: "blue", text: "One of ten lands. All of them used to move at the same time, seen or not." },
      },
      {
        flow: [
          { t: "Record", d: "On a slow device, doing what players do" },
          { t: "Find the longest bar", d: "Not the one you suspect" },
          { t: "Change one thing", d: "Only one, or you won't know what helped" },
          { t: "Record again", d: "Better? Keep it. Not better? Take it out again" },
        ],
        title: "The loop we went through, again and again",
        loop: "Stop when a real thumb on a real phone doesn't notice anything any more.",
      },
      { h: "1. Draw once, show often", hook: "The biggest step of all. It costs us one minute." },
      { p: "Our art was made of thousands of small shapes, and the phone worked them all out again while the map moved. Now a script draws every picture once on our computer and saves it as a finished image. The phone only has to show it. This was the biggest step of all." },
      { p: "The price is a slightly larger app, and pictures that have to be made again when something changes. A script does that, so it costs us nothing but a minute." },
      { h: "2. What nobody sees costs nothing", hook: "Balloons far below the screen kept the phone busy." },
      { p: "Waves, balloons and snowflakes far above or below the screen used to move as well. Now everything that moves knows at which height it can be seen. Outside of that it is switched off completely, not just invisible. An invisible thing that moves is still work." },
      { h: "3. Only move things in the two cheap ways" },
      { p: "Position and transparency can be changed by the graphics chip alone. Width, height, shadow or colour make the phone think about the layout again. So in our game things slide, turn, grow and fade. Nothing else is allowed to move." },
      {
        versus: [
          { t: "Cheap to move", list: ["Sliding, turning, growing with `transform`", "Fading with `opacity`", "The graphics chip does it alone, even when the rest of the app is busy"] },
          { t: "Expensive to move", bad: true, list: ["Width, height, distance to the edge", "Shadows, blur and colour gradients", "Every step makes the phone measure and paint again"] },
        ],
      },
      { code: "/* Expensive: the layout is worked out again for every picture */\n.arrow { transition: left 0.5s; }\n.arrow.gone { left: 100%; }\n\n/* Cheap: the same movement, done by the graphics chip */\n.arrow { transition: transform 0.5s; }\n.arrow.gone { transform: translateX(400px); }", name: "The same movement, written in two ways" },
      { h: "4. A still board draws nothing" },
      { p: "While you think about your next tap, nothing changes on the board. So nothing is drawn either. It wakes up when an arrow leaves and goes back to sleep afterwards. That is kind to the battery too: in a puzzle game people think much longer than they tap." },
      { h: "5. Start with what is on the screen", hook: "2.5 seconds before, 1.2 after. See both next to each other." },
      { p: "At the start we used to build the whole world, all ten lands. Now only the part around your level is there when the game opens, and the rest follows in small steps while you look at it. The library for the 3D board is only started when somebody opens the 3D board." },
      { p: "We measured the start in Chrome with the processor slowed down five times, because a fast computer hides everything." },
      { demo: "race", title: "The start of the game, before and after", text: "In real time, with our measured numbers: 2.5 seconds before, 1.2 seconds after.", use: { before: 2.5, after: 1.2, pic: "land-1", go: "Open both" } },
      { h: "6. Never wait for the internet to say hello", hook: "Without a connection our game needed more than 14 seconds to open." },
      { p: "Our game asked the server who you are before it opened. With a good connection you don't notice. Without one it took more than 14 seconds until the phone gave up. Now the game opens at once with what the phone already knows, and the check runs behind it." },
      {
        flow: [
          { t: "Open with what is stored", d: "Your level, your stars, your look. All of it is on the phone" },
          { t: "Ask the server quietly", d: "Nobody has to wait for the answer" },
          { t: "Correct if needed", d: "In most cases there is nothing to correct" },
        ],
        title: "How the game opens now",
      },
      { h: "7. Test on a real phone, with a real thumb" },
      { p: "On one phone two level buttons were sometimes missing after a fast swipe: 8 times out of 20. On the computer it never happened. The reason was too many small layers, more than the phone could paint in time. We put everything that stands still into one big layer, swiped 13 more times, and the buttons were always there." },
      { p: "No test on a computer would have shown us that. A phone from the middle of the price list is the best tool we own." },
      { h: "Which of these help your app too?", hook: "Not only for games: what is worth it for shops and other apps." },
      {
        table: {
          head: ["Change", "Games", "Shops and other apps", "Effort"],
          rows: [
            ["Finished pictures instead of drawing", "Very much", "For maps, charts and icons", "Medium"],
            ["Switch off what nobody sees", "Very much", "For long lists", "Medium"],
            ["Move only position and transparency", "Yes", "Yes, everywhere", "Small"],
            ["Draw nothing when nothing changes", "For puzzles and board games", "Usually so already", "Small"],
            ["Build only the first screen at the start", "Yes", "Yes, everywhere", "Medium"],
            ["Open without waiting for the server", "Yes", "Yes, everywhere", "Medium"],
            ["Try it on a cheap phone", "Yes", "Yes, everywhere", "Small"],
          ],
        },
      },
      { h: "If you only do three of them", hook: "The short list for people in a hurry." },
      {
        steps: [
          "Measure first, on a slow device. What you suspect is often not what is slow.",
          "Stop everything that is not on the screen.",
          "Open with what you have, and fetch the rest afterwards.",
        ],
      },
      { p: "Websites follow the same rules, by the way. We made the same mistake there and wrote down [how our own page went from 6.1 to 1.5 seconds](/blog/faster-product-page-on-phones)." },
    ],
    faq: [
      { q: "How many frames per second does a mobile game need?", a: "60 is what most phones show and what feels smooth. A calm puzzle also works with 30, as long as it is a steady 30. Jumping between the two is worse than either." },
      { q: "Why does my game run well on my phone and badly on others?", a: "Because developers tend to own good phones. Test on one from the middle of the price list, with a full memory and a half-empty battery. That is what most people play on." },
      { q: "What is a good start time for an app?", a: "Google calls a cold start of five seconds or more excessive. For people that is already far too long. We aim for about two seconds until something useful is on the screen." },
      { q: "Does a smooth game use more battery?", a: "Not if it rests when nothing happens. The biggest waste is moving things nobody sees." },
      { q: "Can AKgroupz make my app faster?", a: "Often, yes. [Write to us](/#contact) what is slow and on which phone, and we tell you whether it is worth the work." },
    ],
    end: "arrow",
  },
  {
    slug: "clinko-christmas-theme",
    name: "Christmas in Clinko",
    topic: "Clinko",
    ...day,
    title: "Christmas in Clinko: How We Dressed the Whole App for a Week",
    heading: "Christmas in Clinko: snow on 36 pages, gone by New Year",
    description: "Snow, lights and a village at night: how we gave the Clinko app a Christmas look for one week without getting in the way of the games. With a snow demo.",
    short: "From 24 December it snowed in Clinko, on 36 pages at once. On 25 December there was a page with Santa and a gift. When the new year begins, all of it disappears by itself. Here is how we planned it, for everybody who wants to dress up an app for a few days.",
    quiz: [
      { q: "How many moving pictures does a whole snowstorm need?", options: ["1,000", "50", "2"], right: 2, why: "Two sheets of snow, laid out like tiles, slide down at different speeds.", to: "Rule two: it must not cost anything" },
      { q: "Should the snow fall in front of the buttons or behind them?", options: ["Behind", "In front, it looks better"], right: 0, why: "You can read and tap as on any other day, and no flake covers an ad.", to: "Rule one: the snow stays behind" },
      { q: "You change to another page of the app. What does the snow do?", options: ["It starts again from the top", "It goes on falling in the same place"], right: 1, why: "It follows the clock of the phone. Where a flake is depends only on the time of day.", to: "Rule two: it must not cost anything" },
      { q: "When do you decide how a festival look ends?", options: ["Before it begins", "On the last day"], right: 0, why: "The end date is part of the theme. Ours switches itself off, even on a phone that got no update.", to: "Rule three: decide the end before you begin" },
    ],
    blocks: [
      { facts: [{ v: "36", t: "pages of the app got snow and lights" }, { v: "8", t: "days, from 24 to 31 December" }, { v: "2", t: "pictures of snow are enough for a whole storm" }, { v: "0", t: "things to do on 1 January, it ends by itself" }] },
      { h: "What players saw" },
      {
        split: [
          { list: ["**Falling snow, a string of lights and a small village at night** behind nearly every page of the app.", "**A bit of snow on the bar at the bottom,** and a Christmas version of our logo at the top.", "**A page of its own on 25 December.** Santa runs across the first screen, a countdown shows how long the day still lasts, and at the very end of the page a gift waits to be opened."] },
          { p: "The gift, some coins and diamonds, was there for everybody who opened it that day. One per person, and nothing to buy." },
        ],
        beside: { pic: "santa", alt: "Santa with a sleigh, from the Christmas page of the Clinko app", back: "night", text: "Santa from the event page. He only runs while you look at him." },
      },
      { h: "The plan on one line", hook: "Eight days, planned from the end." },
      {
        flow: [
          { t: "24 December", d: "The theme appears on 36 pages" },
          { t: "25 December", d: "The event page opens for one day, with the gift at its end" },
          { t: "26 to 31 December", d: "The event is over, the snow stays" },
          { t: "1 January, midnight", d: "The theme switches itself off, Indian time" },
        ],
        title: "Eight days, planned from the end",
      },
      { h: "Rule one: the snow stays behind", hook: "Move the snow in front of the buttons and see what happens." },
      { p: "It is tempting to let snow fall over everything. It looks great for a minute and then it is in the way. Ours falls behind the cards, the buttons and the text, never in front of them. You can read and tap as on any other day." },
      { p: "There is a second reason that has nothing to do with taste. Our app shows ads, and an ad must not be covered by anything, not even by a snowflake. Whoever puts decoration on top of an ad risks trouble with the ad network. Behind the content there is no such problem. The snow on our bottom bar hangs down into the bar for the same reason: an ad sits right above it." },
      { demo: "snow", title: "Move the snow and see for yourself", text: "The pictures of the snow and the village are the ones from the app." },
      { h: "Rule two: it must not cost anything", hook: "A whole snowstorm out of two pictures." },
      { p: "A thousand single snowflakes would keep a phone busy. We use two pictures with snow on them, laid out like tiles. One has small soft dots, the other one flakes. They slide down at different speeds, the flakes about one and a half times as fast, and sway a little to the side. Because one tile looks like the next, you can't see where it begins again." },
      {
        table: {
          head: ["", "A thousand flakes", "Two sheets of tiles"],
          rows: [
            ["Things that move", "1,000", "2"],
            ["Work per picture", "Every flake gets a new place", "Two sheets slide, the graphics chip does it alone"],
            ["Looks real?", "Yes", "Yes, because of the two speeds"],
            ["Size of the pictures", "Tiny", "Two small files, about 22 KB together in our app"],
          ],
        },
      },
      { p: "One detail nobody notices, and that is its job: the snow follows the clock of the phone. Where a flake is depends only on the time of day. So when you change to another page, the snow goes on falling in the same place instead of starting again from the top." },
      { p: "On the event page only the part you are looking at moves. While Santa is above the edge of the screen, he stands still and waits for you to come back." },
      { h: "Rule three: decide the end before you begin" },
      { p: "We all know the shop that still has a Santa in the window in February. So the end date is part of the theme. At midnight on 1 January, Indian time, it switches itself off, even on a phone that got no update. We also wrote down every place that belongs to it, so that it can be taken out cleanly afterwards." },
      { code: "const ENDS_AT = Date.parse('2027-01-01T00:00:00+05:30');\nconst isOn = () => Date.now() < ENDS_AT;\n\nexport function ChristmasTheme() {\n  return isOn() ? <Theme /> : null;\n}", name: "The whole trick, shortened from the code of our app" },
      { note: "Write the time zone into the date. \"1 January\" is a different moment in Mumbai, London and New York, and a phone knows only its own." },
      { h: "What stays after the snow", hook: "The part of Christmas that we keep all year." },
      { p: "Before Christmas every page brought its own background. To make it snow everywhere we first gave all of them a shared one. That is not a decoration, it is a repair, and it stays: the next festival is a change in one place instead of 36." },
      { h: "Theme, event or both?", hook: "One changes how the app looks, the other gives people a reason to come." },
      {
        versus: [
          { t: "A theme", list: ["Changes how the app looks, not what it does", "Can run for a week or longer", "Reaches everybody who opens the app", "Little can go wrong"] },
          { t: "An event", list: ["Gives people something to do, and a reason to come today", "One or a few days, with a clear end", "Reaches those who go to its page", "Needs a server that says who has already opened the gift"] },
        ],
      },
      { p: "We did both, and in this order: first the theme, so that everybody saw that something was going on, then the event for one day." },
      { h: "A checklist for your own app", hook: "Seven things to tick off before the next festival." },
      {
        check: [
          "Decorate the edges and the background, not the buttons.",
          "Set the end date in the same minute as the start date, with its time zone.",
          "Leave popups, error messages and payment screens alone. Nobody wants snow there.",
          "Keep everything away from ads.",
          "Try it on a slow phone before you like it.",
          "Think of people who get dizzy: respect the setting for less movement.",
          "Write down what was added, so that somebody can remove it in January.",
        ],
      },
      { h: "Which days are worth it?" },
      { p: "Not every festival needs snow or fireworks. Three questions help. Do most of your users celebrate it? Is there a picture everybody recognises at once? And will you have time to take it down again? For an app with people in many countries, New Year is the safest choice, because it is the one day that nearly everybody shares." },
      { p: "New to the app? [How Clinko works](/products/clinko/how-it-works) explains the coins, the diamonds and the nine games." },
    ],
    faq: [
      { q: "Does the Christmas theme slow Clinko down?", a: "It is built so that it doesn't: only two sheets of snow move, and the graphics chip moves them alone." },
      { q: "Can I still open the Christmas gift?", a: "No, the event page was open on 25 December only. There are other bonuses in the app every day." },
      { q: "Why does the snow stop at midnight Indian time?", a: "Because we make Clinko in India. The date is fixed in the app, so it is the same moment for everybody." },
      { q: "How do I add snow to my own app or website?", a: "Take one picture of snow whose edges fit together, repeat it on a layer that is one tile taller than the screen, and slide that layer down by exactly one tile, again and again. A second layer with another speed makes it look real." },
      { q: "Do seasonal themes need a new app version?", a: "Not always. Pictures and texts can often be sent as a small update. The important part is that the end is already built in, for all those who don't update." },
    ],
    end: "clinko",
  },
  {
    slug: "faster-product-page-on-phones",
    name: "From 6.1 to 1.5 seconds",
    topic: "Websites",
    ...day,
    title: "Our Page Took 6.1 Seconds on a Phone. Now It Takes 1.5",
    heading: "Our page took 6.1 seconds on a phone. Two mistakes later it takes 1.5",
    description: "How we brought the mobile PageSpeed score of a product page from 78 to 100: a headline that waited for JavaScript, and pictures that were far too large.",
    short: "The page about Clinko scored 97 on a computer and 78 on a phone. The largest thing on the screen needed 6.1 seconds to appear. The design was not the problem and neither was the server. We were hiding our own headline.",
    quiz: [
      { q: "When should the main thing on a page be visible?", options: ["Within 2.5 seconds", "Within 5 seconds", "Within 10 seconds"], right: 0, why: "That is what Google calls good. More than 4 seconds counts as poor.", to: "What LCP means" },
      { q: "Our headline needed 6.1 seconds to appear. Why?", options: ["The server was slow", "We were hiding it ourselves", "The text was too long"], right: 1, why: "It was on the phone long before, but set to invisible until a script arrived.", to: "Mistake one: a headline that waited for a script" },
      { q: "Should the big picture at the top of a page be loaded lazily?", options: ["Yes, that saves time", "No, never"], right: 1, why: "Lazy loading is for pictures further down. The main one should come as early as possible.", to: "What to do with pictures in general" },
      { q: "What did we buy to get from 78 to 100 points?", options: ["Nothing", "A faster server", "A new design"], right: 0, why: "Two mistakes repaired, that was all. Even the animation stayed.", to: "What we did not do" },
    ],
    blocks: [
      { facts: [{ v: "78 → 100", t: "PageSpeed score on a phone" }, { v: "6.1 → 1.5 s", t: "until the largest thing is visible" }, { v: "2", t: "mistakes, both our own" }, { v: "0", t: "animations we had to remove" }] },
      { demo: "race", title: "Feel the difference", text: "In real time, with our measured numbers. Count along on the left side. That is how long somebody on a slow phone looked at an empty screen.", use: { before: 6.1, after: 1.5, pic: "clinko" } },
      { h: "What the test said" },
      {
        table: {
          head: ["PageSpeed Insights, mobile", "Before", "After", "What Google calls good"],
          rows: [
            ["Performance score", "78", "100", "90 or more"],
            ["Largest thing visible (LCP)", "6.1 s", "1.5 s", "2.5 s or less"],
          ],
        },
      },
      { p: "Both tests ran on 27 December 2026 with [Google's PageSpeed Insights](https://pagespeed.web.dev/), which pretends to be a mid-range phone on a slow connection. On a computer the same page had 97 points from the start. That is why nobody had noticed: we look at our pages on computers." },
      { h: "What LCP means", hook: "The one number that comes close to \"now it's open\"." },
      { p: "LCP stands for Largest Contentful Paint. It is the moment when the biggest picture or text of the first screen is there. Not when the page is finished, and not when the first dot appears. It comes close to what a visitor would call \"now it's open\"." },
      {
        table: {
          head: ["Google's three core values", "What they measure", "Good is"],
          rows: [
            ["LCP, Largest Contentful Paint", "How soon the main thing is visible", "2.5 seconds or less"],
            ["INP, Interaction to Next Paint", "How soon the page answers a tap", "200 milliseconds or less"],
            ["CLS, Cumulative Layout Shift", "How much things jump around while loading", "0.1 or less"],
          ],
        },
      },
      { p: "The numbers are from [web.dev](https://web.dev/articles/vitals). They have to be reached in three out of four visits, on phones and on computers. Google writes that good values [fit what its ranking systems want to reward](https://developers.google.com/search/docs/appearance/core-web-vitals). It doesn't promise a better place for them, and neither do we. But a visitor who has left can't read your page." },
      { h: "Where the seconds go", hook: "Four stations. Ours were nearly all lost at the last one." },
      { p: "Before you repair anything, find out in which part of the way the time is lost. There are four, always in this order:" },
      {
        flow: [
          { t: "The server answers", d: "Rule of thumb: about 40% of the time" },
          { t: "The browser finds the main thing", d: "Under 10%. Late if a script has to name it first" },
          { t: "The main thing is loaded", d: "About 40%. Late if the file is too big" },
          { t: "It is shown", d: "Under 10%. Late if something hides it" },
        ],
        title: "The four parts of LCP",
        loop: "The shares are [Google's rule of thumb](https://web.dev/articles/optimize-lcp). Ours were nowhere near that: nearly everything was lost in the last part.",
      },
      {
        split: [
          { h: "Mistake one: a headline that waited for a script", hook: "The text was on the phone all along. We had made it invisible." },
          { p: "Our first screen comes to life when you open it. The letters rise, the logo turns into place, the text slides up. To do that, everything started invisible, and a script made it visible step by step." },
          { p: "On a computer the script is there in a blink. On a slow phone it has to be downloaded, read and started first. All that time the text was already on the phone, finished, and set to invisible. Visitors looked at an empty purple screen because we wanted to greet them nicely." },
        ],
        beside: {
          flow: [
            { t: "The page arrives", d: "Headline included, but set to invisible" },
            { t: "The script is downloaded", d: "The visitor sees nothing" },
            { t: "The script is read and started", d: "Still nothing" },
            { t: "The headline fades in", d: "6.1 seconds after the tap" },
          ],
          title: "What a slow phone went through",
        },
      },
      { p: "The cure was to let the style sheet do the same movement instead of the script. It arrives with the page and starts at once. And the letters no longer begin at zero but at 30 percent, so there is something to read from the very first picture." },
      { code: "/* Before: invisible until a script says otherwise */\n<h1 style=\"opacity: 0\">Play. Earn. Redeem.</h1>\n<script src=\"animation.js\"></script>\n\n/* After: the style sheet does it, and nothing starts at zero */\n@keyframes rise {\n  from { opacity: 0.3; transform: translateY(24px); }\n}\nh1 { animation: rise 0.7s ease-out; }", name: "The change, in short" },
      { note: "The rule we took from it: nothing on the first screen may start invisible and wait for JavaScript. Further down the page it doesn't matter, because the script has long arrived by then." },
      { h: "Mistake two: poster-sized pictures for a stamp" },
      { p: "The coin on our page is less than 100 points wide on a phone. We sent a picture made for a big screen. Our website tool can send a fitting size, but only if you tell it how wide the picture will be shown. We had forgotten that line on several pictures. One line each, and the phone gets a file that fits." },
      { code: "// Without \"sizes\" the browser has to assume the full width of the screen\n<Image src=\"/coin.png\" width={485} height={485} />\n\n// With it, a phone downloads a small file\n<Image src=\"/coin.png\" width={485} height={485} sizes=\"96px\" />", name: "One line per picture (Next.js, but every modern tool has something like it)" },
      { h: "What to do with pictures in general", hook: "Five times yes, four times no." },
      {
        versus: [
          { t: "Do", list: ["Send a size that fits the screen", "Use a modern format such as WebP or AVIF", "Always give width and height, so nothing jumps", "Load pictures further down only when they are needed", "Give the one main picture `fetchpriority=\"high\"`"] },
          { t: "Don't", bad: true, list: ["Load the main picture lazily. Google writes: never", "Mark five pictures as important. Then none is", "Hide a picture and load it anyway", "Put words into pictures. Search engines and screen readers need text"] },
        ],
      },
      { h: "What we did not do", hook: "No new server, no new design, and the animation stayed." },
      {
        list: [
          "We did not remove the animation. It looks the same as before.",
          "We did not change the server or buy anything.",
          "We did not chase the last points on other pages. A score is a tool, the wait is what people feel.",
        ],
      },
      { h: "What is behind the score" },
      { p: "The number from 0 to 100 is put together from five measurements. Two of them make up more than half of it, and that tells you where to begin." },
      {
        table: {
          head: ["Measurement", "Share of the score", "Usual reason when it is bad"],
          rows: [
            ["Total Blocking Time", "30%", "Too many or too large scripts"],
            ["Largest Contentful Paint", "25%", "Big pictures, slow server, hidden text"],
            ["Cumulative Layout Shift", "25%", "Pictures and ads without a fixed size"],
            ["First Contentful Paint", "10%", "Fonts and styles that hold everything up"],
            ["Speed Index", "10%", "All of the above together"],
          ],
        },
      },
      { p: "The shares are the ones [Google gives for Lighthouse 10](https://developer.chrome.com/docs/lighthouse/performance/performance-scoring), the program behind the test. 90 and more is green, 50 to 89 orange, everything below red. Run the test three times: a few points up or down are normal and mean nothing." },
      { h: "Check your own page in five minutes", hook: "Five steps to tick off, and what to do with the result." },
      {
        check: [
          "Open [PageSpeed Insights](https://pagespeed.web.dev/), paste your address and look at the mobile result, not the one for computers.",
          "Find \"Largest Contentful Paint\". The test shows you which element it is.",
          "If it is a text, ask why it comes late. Usually it is hidden, or it waits for a font or a script.",
          "If it is a picture, compare its real size with the size on the screen.",
          "Change one thing, test again, and only then the next.",
        ],
      },
      {
        pick: [
          { label: "A big picture", title: "Make the file smaller, then make it earlier", text: "Send the right size in a modern format. Take away lazy loading for this one picture, and give it a high priority. If it is a background from a style sheet, the browser finds it late: a normal picture in the page is quicker." },
          { label: "A headline", title: "Something is holding it back", text: "Look for an animation that starts at zero, for a font that has to arrive first, and for scripts in the head of the page. Text is already there when the page arrives, so it should be visible at once." },
          { label: "A slider or video", title: "Ask whether you need it on a phone", text: "Sliders are the most common reason for slow first screens, and few people look at the second slide. Show the first picture as a normal picture and load the rest later. For a video, show a still." },
          { label: "A cookie banner", title: "The banner is larger than your content", text: "On a phone a big banner can be the largest thing on the screen. Make it smaller, and load it without holding up the page behind it." },
        ],
        ask: "What does the test show as your largest element?",
      },
      { h: "Do you need a new website?" },
      { p: "Two small mistakes, and both were ours. That is the good news about slow pages: most of the time you don't need a new website, you need somebody who looks closely. A new one makes sense when the old one was built from dozens of plug-ins that nobody dares to touch any more." },
      { p: "The same thinking helped our game: [seven things that made it smooth on ordinary phones](/blog/smooth-mobile-game-on-ordinary-phones)." },
    ],
    faq: [
      { q: "What is a good LCP?", a: "2.5 seconds or less, in at least three out of four visits. More than 4 seconds counts as poor." },
      { q: "Why is my page fast on a computer and slow on a phone?", a: "A phone has a weaker processor and often a weaker connection. Scripts that take a blink on a computer take seconds there. The test for phones pretends to be exactly such a device." },
      { q: "Does a faster page rank higher in Google?", a: "Google says that good values fit what its systems want to reward, and gives no number. A fast page with nothing to say won't rank. Between two equally useful pages it can help, and it keeps the visitors you already have." },
      { q: "Do I have to remove my animations?", a: "No. Let the style sheet do them, start from something visible, and only use scripts for what comes further down." },
      { q: "Why does the score change every time?", a: "The test loads your page over the real internet each time. A few points are noise. Compare the seconds, not single points." },
      { q: "Can you do this for my website?", a: "Yes. [Send us the address](/#contact), we have a look and tell you what is slow before we talk about anything else." },
    ],
    end: "project",
  },
  {
    slug: "questions-before-you-build-an-app",
    name: "Before you build an app",
    topic: "Making apps",
    ...day,
    title: "9 Questions to Answer Before You Have an App Built",
    heading: "Nine questions to answer before you have an app built",
    description: "What to decide before you pay anybody for an app: the first minute, app or website, version one, sign-in, data, who looks after it, and who owns it.",
    short: "Most app projects don't fail at the code. They fail because nobody asked the simple questions early enough. We ask them about our own apps too. Answer these nine on one page and you will get better offers, and fewer surprises.",
    quiz: [
      { q: "Your customers come once or twice a year. What fits better?", options: ["An app", "A website"], right: 1, why: "Few people keep an app for two visits a year. A website opens with one tap.", to: "2. Does it have to be an app?" },
      { q: "How many phones in India run Android?", options: ["About 50%", "About 75%", "About 95%"], right: 2, why: "95 percent in November 2026. In the whole world it is 72 percent.", to: "3. Android, iPhone or both?" },
      { q: "Which question saves the most money?", options: ["What can we leave out?", "Which colours do we use?"], right: 0, why: "Version one should do one thing well. Everything else is a plan for later.", to: "4. What is not in version one?" },
      { q: "In whose name should the store account be?", options: ["The developer's", "Yours"], right: 1, why: "Whoever owns the account owns the app in the store. The developer can come in as a guest.", to: "9. Whose is it in the end?" },
    ],
    blocks: [
      { h: "How an app comes into being" },
      { p: "The nine questions all belong to the first station on this way. It is the cheapest one: here a mistake costs a line on a sheet of paper. At the end of the way the same mistake costs weeks." },
      {
        flow: [
          { t: "Questions", d: "One page with nine answers. You are here" },
          { t: "Sketch", d: "The main screens as simple drawings, before anything is built" },
          { t: "Version one", d: "The one thing the app is for, and nothing else" },
          { t: "Test", d: "With real people. New Google accounts need 12 of them for 14 days" },
          { t: "Launch", d: "Store page, pictures, review by the store" },
          { t: "Care", d: "Updates, new phones, new rules, wishes from users" },
        ],
        title: "From an idea to an app that stays alive",
        loop: "What you learn from real users goes back into the next version.",
      },
      { h: "1. What does somebody do in the first minute?", hook: "If it takes three sentences, you have an idea. If it takes a page, you have wishes." },
      { p: "Not \"what can the app do\", but: a person opens it for the first time, and then? If you can tell that in three sentences, you have an idea. If you need a page, you have a list of wishes. In our own app the answer is: sign in, turn the wheel, get your first diamonds." },
      { p: "Try it on somebody who doesn't know your plan. Tell them the three sentences and ask what they would tap first. If they hesitate, the first minute isn't ready yet." },
      { h: "2. Does it have to be an app?", hook: "Answer six questions and see where you end up." },
      { p: "A website opens with one tap, is found by search engines and needs no approval from a store. An app is right when people come back often, when it needs the phone itself, or when it has to feel like a game. Answer six questions and see where you end up:" },
      { demo: "decide", title: "App or website?", text: "A rule of thumb, not a verdict. Many businesses start with a website and build the app when the same people come back every week." },
      {
        table: {
          head: ["", "Website", "App"],
          rows: [
            ["How people find it", "Search, links, a QR code", "The store, or because you tell them"],
            ["First step", "Open it", "Install it, then open it"],
            ["Changes", "At once, for everybody", "After a review by the store, when people update"],
            ["Works offline", "Hardly", "Yes, if it is built for it"],
            ["Notifications", "Possible, seldom allowed", "Yes, if people agree"],
            ["Rules of others", "Few", "Those of Google and Apple"],
          ],
        },
      },
      { h: "3. Android, iPhone or both?" },
      { p: "Look at your customers, not at your own phone. The answer depends on the country more than on anything else:" },
      {
        table: {
          head: ["Phones in use, November 2026", "Android", "iPhone"],
          rows: [
            ["[India](https://gs.statcounter.com/os-market-share/mobile/india)", "95%", "5%"],
            ["[The whole world](https://gs.statcounter.com/os-market-share/mobile/worldwide)", "72%", "28%"],
          ],
        },
      },
      { p: "Tools like the one we work with serve both from one code base. Two stores still mean two sets of tests, rules and pictures. We began with Android for both of our apps." },
      { h: "4. What is not in version one?" },
      { p: "This question saves more money than any other. Write down everything you want, then cross out what the app can live without on its first day. Version one should do one thing so well that people miss it when it is gone. The list you crossed out is your plan for the time after." },
      {
        guess: [
          { t: "The one thing people open it for", yes: true, why: "Without it there is no reason to install the app." },
          { t: "A chat between users", yes: false, why: "It needs moderation, reports and blocking. That is a project of its own." },
          { t: "A way to reach you", yes: true, why: "The first users find the mistakes. Make it easy for them to tell you." },
          { t: "Points, levels and badges", yes: false, why: "They make a good app better. They don't save an empty one." },
          { t: "Deleting the account, if there is one", yes: true, why: "Google Play asks for it, so it can't wait." },
          { t: "A second and third language", yes: false, why: "Texts change a lot at the beginning. Translate when they stand still." },
          { t: "Counting whether people come back", yes: true, why: "It is the number that tells you whether version two is worth it." },
          { t: "Dark and light design", yes: false, why: "Nice to have. Choose one and do it well." },
        ],
        title: "Version one or later?",
        yes: "Version one",
        no: "Later",
      },
      { h: "5. Who changes the content?", hook: "If only a developer can do it, you will pay for every comma." },
      { p: "Prices, pictures, texts, offers: something changes every week. If only a developer can do it, you will pay for every comma. Ask for an admin panel, a simple page where you change things yourself. It belongs into the first offer, because it is often forgotten and never small." },
      { h: "6. How do people sign in?" },
      { p: "Every field costs you visitors. Ask yourself whether you need an account at all. If yes, one tap with an account that people already have is easier than a new password. And decide now what happens when somebody loses their phone." },
      { h: "7. Which data do you really need?" },
      { p: "Data you don't collect can't be lost, stolen or asked for. Both stores want to know what you collect and why. And if people can create an account, Google Play wants them to be able [to delete it again, in the app and on the web](https://support.google.com/googleplay/android-developer/answer/13327111?hl=en). Plan that page from the beginning. Ours is [here for Clinko](/products/clinko/account-deletion)." },
      { h: "8. What keeps it alive?", hook: "Ask who answers when something breaks on a Sunday." },
      { p: "An app is never finished. Phones change, stores change their rules, a server has to be paid every month. Ask each company that makes you an offer: what does a normal year cost after the launch, and who answers when something breaks on a Sunday?" },
      { note: "A cheap offer without a word about the time after is not cheap. It is only the first half of the price." },
      { h: "9. Whose is it in the end?", hook: "Five things that should be in your name from the first day." },
      { p: "The store account, the address of the website, the code and the data should belong to you, not to the company that builds it. It is the best insurance you can buy, and it costs next to nothing if you do it at the start." },
      {
        table: {
          head: ["What", "In whose name", "Good to know"],
          rows: [
            ["Google Play account", "Yours", "[25 dollars, once](https://support.google.com/googleplay/android-developer/answer/6112435?hl=en). Let the developer in as a guest"],
            ["Apple developer account", "Yours", "[A yearly membership](https://developer.apple.com/programs/)"],
            ["Web address", "Yours", "Whoever owns it owns your email too"],
            ["Code", "Yours, once it is paid", "Ask for access from the first day, not at the end"],
            ["Data of your users", "Yours, and your duty", "Know where it is stored and who can see it"],
          ],
        },
      },
      { h: "Your page of answers" },
      { p: "Fill it in here and copy it. It is all a good developer needs for a first talk. Short is fine: the grey examples show how short." },
      { demo: "answers", title: "Nine lines that save weeks" },
      { h: "What a good offer looks like", hook: "Compare how they answer, not only the price." },
      { p: "Send the same page to two or three companies. Then compare not only the price, but how they answer:" },
      {
        list: [
          "**They ask back.** Whoever has no questions after reading your page hasn't read it.",
          "**They leave things out.** A good partner tells you what you don't need yet.",
          "**They name what is not included.** Texts, pictures, store accounts, care after the launch.",
          "**They show something you can open.** An app in the store says more than twenty slides.",
          "**They split the work into steps,** each with something you can try out at the end.",
        ],
      },
      { h: "And plan the time in the store" },
      { p: "The last station takes longer than people think. A new personal account at Google has to run a test with real people first: [12 testers for 14 days](/blog/google-play-12-testers-14-days). Apple says that it looks at [half of all apps within 24 hours and at 90 percent within 48](https://developer.apple.com/distribute/app-review/). Both can send your app back with questions, so never promise a launch date for the day after you upload." },
    ],
    faq: [
      { q: "How long does it take to build an app?", a: "It depends on question four. A small first version is a matter of weeks to a few months, and every wish you add moves the date. Be careful with anybody who names a date before asking these questions." },
      { q: "What does an app cost?", a: "Nobody can say that without your nine answers. What drives the price: the number of different screens, accounts and payments, an admin panel, and a second platform. Ask for a price for version one and a second one for a year of care." },
      { q: "Should I write a specification first?", a: "One page is enough for a first talk: the nine answers and two or three examples of apps you like. The details come better together with the people who build it." },
      { q: "Is a website cheaper than an app?", a: "Usually, and it is online sooner. If people visit you once or twice a year, it is also the better choice." },
      { q: "Do I need an app for Android and iPhone at the same time?", a: "Rarely. Start where most of your customers are, learn from them, and add the second one when the first works." },
      { q: "Can AKgroupz build my app?", a: "Yes, that is one half of what we do. [Tell us about your project](/#contact) and we answer by email." },
    ],
    end: "project",
  },
];

export const BLOG = "/blog";
/** The list for feed readers (app/blog/rss.xml). */
export const FEED = `${BLOG}/rss.xml`;
export const postPath = (p: Pick<Post, "slug">) => `${BLOG}/${p.slug}`;

/** Minutes to read, at 220 words each. With the questions of a guide: 10 seconds to answer each of them and 20 for everything to try out. */
export function minutes(blocks: Block[], faq: Faq[] = [], quiz: Quiz = []) {
  const text = [...blocks.map((b) => Object.values(b)), ...faq.map((f) => [f.q, f.a]), ...quiz.map((q) => [q.q, ...q.options, q.why])].flat().map((v) => (typeof v === "string" ? v : typeof v === "object" ? JSON.stringify(v) : "")).join(" ");
  const hands = quiz.length ? quiz.length * 10 + blocks.filter((b) => "demo" in b || "cards" in b || "guess" in b).length * 20 : 0;
  return Math.max(1, Math.round(text.split(/\s+/).length / 220 + hands / 60));
}
