/* English: the pattern for all other languages. How a line is read: parse.ts */
export const SHORT_EN = `
@ start how-to-start-clinko
T How to Start with Clinko: The First Ten Minutes
H How to start with Clinko: your first ten minutes
S Install Clinko from Google Play, sign in with Google and begin with the free wheel. Ten calm minutes are enough to see how everything works.
? What do you need to sign in? | *A Google account | A phone number | A bank card :: There is only one button: Continue with Google. No password to invent. > 1
? What should you play first? | Tic Tac Toe | *The wheel | Dice :: The wheel is free and gives diamonds, and diamonds open the other games. > 2
? What does a round cost in rupees or dollars? | A small entry | *Nothing at all :: You can't buy anything in Clinko, not even by mistake. > 3
# Install it and sign in
+ Open Google Play and look for "Clinko". The maker is AKgroupz.
+ Tap **Continue with Google** and choose your account.
+ Did a friend send you a code? Enter it before you collect your first coin. Later it is no longer possible.
# What to do in the first ten minutes
X Spin the wheel once and collect the diamonds
X Scratch one card
X Collect the daily bonus
X Play one round of Tic Tac Toe on easy
X Open the tasks and look at what today asks for
X Look at the leaderboard, so you know what the others have
# Coins and diamonds are two different things
| | Diamonds | Coins
| Where from | Wheel, scratch cards | Games, tasks, bonuses, friends
| What for | Starting a round | Rewards and your place on the leaderboard
| Can you buy them? | No | No
More about it: [how to collect diamonds](@diamonds).
# Why a video comes before a prize
A win only counts once you have collected it. Mostly a short video plays first. That video is what pays for the prizes, and it is the reason why you never pay. If you close it halfway, nothing is added.
! Before you begin, switch off your VPN. With one the app does not open. The [few rules](@rules) are quickly read.
Q Is Clinko free? :: Yes, completely. There is nothing to buy and no subscription. The app lives from ads.
Q How old do I have to be? :: 18 or older.
Q Is there Clinko for iPhone? :: No, only for Android at the moment.

@ spin-win clinko-spin-wheel
T Clinko Spin Wheel: How It Works and How to Use It Well
H The Clinko wheel: how to spin, and what it brings
S The wheel is free and gives 1 to {spinMax} diamonds. Small prizes come often, big ones rarely. Diamonds then open the games in which you collect coins.
? What do you win on the wheel? | *Diamonds | Coins | Vouchers :: Diamonds are your ticket to the other games. > 1
? You tap a little harder. What changes? | The wheel turns further | *Nothing :: The result is drawn on our server the moment you tap. > 2
? Ten small prizes in a row. What about spin eleven? | A big one is due | *Same chances as always :: The wheel has no memory. > 2
# How to spin
+ Open the wheel on the Home or Games screen.
+ Tap the button once and let it turn.
+ Watch the short video and collect the diamonds. Only then are they yours.
# Who decides where it stops
Not your finger, and not the wheel. Our server draws the result when you tap, with fixed chances, and the wheel then turns to that field. That keeps it fair: nobody can change the result on their phone, neither you nor anyone else.
% wheel | See for yourself how chance behaves
# What to do with the diamonds
Most games cost {play} diamonds for one round. So a few spins pay for a round of [Quiz](@quiz) or [Tic Tac Toe](@tictactoe), where you decide the result yourself and where the coins are.
# Do this, skip that
g A good idea or not? | Good idea | Skip it
y Spin first, then play :: The wheel is free and fills up your diamonds.
n Close the video as soon as the prize shows :: Then the prize is not collected.
n Pay somebody for a "wheel hack" :: The result is not on the phone, so nothing there can change it.
y Take a break when no video loads :: Sometimes there is none. Try again a little later.
Q Can I win coins on the wheel? :: No, the wheel gives diamonds. Coins come from the games, tasks and bonuses.
Q Is the wheel better at certain times? :: No. The chances are the same all day.
Q Why did my prize not arrive? :: Usually the video was closed too early or the internet was gone for a moment. Write to us in the support chat if it happens again.

@ scratch clinko-scratch-card
T Clinko Scratch Card: Free Diamonds, and How It Works
H Scratch cards in Clinko: rub, look, collect
S A scratch card costs nothing and hides 1 to {scratchMax} diamonds. Rub until the card opens by itself, watch the short video and the diamonds are yours.
? Do you have to rub off everything? | Yes, to the last corner | *No, it opens by itself :: Once enough is free, the card opens on its own. > 1
? Does it matter where you begin? | *No | Yes, in the middle :: What is under it is already decided. > 2
? What does a card cost? | *Nothing | {play} diamonds :: Wheel and scratch card are the two free ones. > 3
# How to scratch
+ Open the scratch card and rub over the silver with your finger.
+ When enough of it is gone, the card opens by itself.
+ Collect the diamonds after the short video.
# What is under it is already decided
The prize is drawn on our server before you see it. Fast, slow, left or right: it makes no difference. Enjoy the rubbing, and don't look for a trick in it.
# Wheel or scratch card?
| | Wheel | Scratch card
| Price | Free | Free
| Prize | 1 to {spinMax} diamonds | 1 to {scratchMax} diamonds
| How it feels | Big swings | Small and steady
Take both. Together they fill your diamonds fastest.
# What people believe
= The cards on the left are better. :: No card knows where it lies. Each one is drawn on its own.
= After many small ones a big one must come. :: Every card starts from zero. It does not know the last one.
= Rubbing slowly helps. :: The prize is known before you touch the card.
= I need diamonds to scratch. :: You don't. It is the other way round: scratching gives them.
Q How many diamonds are on a card? :: Between 1 and {scratchMax} at the moment. We can change the numbers, the app always shows what counts.
Q The card stays closed. What now? :: Rub a larger part of it. If it still does not open, close the game and start again.
Q What are the diamonds good for? :: They start rounds in games such as Quiz and Tic Tac Toe. All about it: [diamonds](@diamonds).

@ quiz clinko-quiz
T Clinko Quiz: Rules, Timer and Tips for More Right Answers
H The quiz in Clinko: five questions, twenty seconds each
S One round has five questions with 20 seconds for each. You get coins for every right answer, and the questions are new every time.
? How long do you have for a question? | 10 seconds | *20 seconds | A minute :: Enough to read calmly, too short to look it up. > 1
? What happens after a wrong answer? | The round is over | *The next question comes :: You keep all coins for the right ones. > 1
? Which game rewards what you know? | The wheel | Dice | *Quiz :: Here nothing is drawn. Only your answer counts. > 2
# How a round works
+ Start the round. It costs {play} diamonds.
+ Read the question and choose one of the answers before the time is up.
+ At the end you see how many were right, and collect the coins for all of them together.
# Try the twenty seconds here
% round | Five little questions against the clock
# Five habits that help
- **Read the whole question.** A small "not" turns everything around.
- **Throw out the impossible ones first.** Two answers are easier than four.
- **Go with your first idea** when you are unsure. An empty answer is never right.
- **Play when you are awake,** not in the last minute before sleep.
- **Remember what you missed.** The question will not come back, but the subject will.
# What does not help
!! Searching for the answer costs more time than you have. And several accounts, scripts or a changed app lead to a block, not to more coins.
Q Do the questions repeat? :: No, every round brings fresh ones.
Q What if the internet drops during a round? :: A question without an answer counts as not answered. Play where your connection is steady.
Q In which language are the questions? :: In English. Simple school English is enough.

@ tictactoe clinko-tic-tac-toe
T Tic Tac Toe in Clinko: How to Win on Every Level
H Tic Tac Toe in Clinko: how to win, and how never to lose
S Three in a row brings coins: up to {hard} on hard. Even a draw is rewarded. With two simple habits you will hardly lose any more.
? Which field is best for your first move? | *The middle or a corner | An edge :: From there most lines are open. > 2
? What does a draw bring? | Nothing | *A few coins :: Less than a win, but more than nothing. > 1
? Two X in a row of the other side. What now? | Build your own row | *Block it :: If you can't win right now, blocking comes first. > 3
# What a round brings
| Level | Win | Draw
| Easy | {easy} coins | {drawEasy} coins
| Medium | {medium} coins | {drawMedium} coins
| Hard | {hard} coins | {drawHard} coins
A round costs {play} diamonds. Coins are yours after you have collected them.
# The first move
Take a corner or the middle. The middle belongs to four lines, a corner to three, an edge only to two. If the other side has the middle, take a corner and stay calm.
# The three questions before every move
+ Can I win right now? Then do it.
+ Can the other side win with its next move? Then block.
+ Can I place a sign that opens two lines at once? This is called a fork, and it can't be blocked.
# Practise here
% tictactoe | A board without coins and without a clock
Q Which level should I choose? :: Begin with easy. When you no longer lose there, go up. Hard brings the most, and a draw there still beats a win on easy.
Q Can one win on hard? :: Against a player without mistakes it ends in a draw. That is why a draw on hard is worth something.
Q Do I play against people? :: No, against the app.

@ latent clinko-got-latent-game
T Clinko Got Latent: How to Play the Secret Number Game
H Clinko Got Latent: find the secret number
S The app thinks of a number from 0 to 10 and you guess. Exactly right brings the most coins, but close is rewarded too.
? Between which numbers is the secret one? | 1 and 100 | *0 and 10 :: Eleven possible numbers, and each is equally likely. > 1
? You guess 6, it was 7. What do you get? | Nothing | *Coins for being close :: Off by one is the second best result. > 2
? Which guess is never far away? | 0 | *5 | 10 :: From 5 it is five steps at most, in both directions. > 3
# How to play
+ Start a round for {play} diamonds.
+ Choose a number from 0 to 10.
+ The secret number is shown. If you were close enough, collect your coins.
# Close counts
| Your guess | Coins at the moment
| Exactly right | {exact}
| Off by 1 | {near}
| Off by 2 to 5 | {close}
| Further away | None
# Is there a clever number?
Exactly right is pure luck: every number has the same chance. But close is a question of place. At the edge, half of the numbers are far away. In the middle, none is. Try it and watch the coloured fields.
% latent | Guess a number and see what it covers
# What you should not believe
= A number that came twice will not come again. :: Every round is drawn anew. The last one is forgotten.
= There are lists with the next numbers. :: The number is drawn on our server when the round begins. Nobody can know it.
= More diamonds make the chance better. :: Every round costs the same and has the same chances.
Q What does "Latent" mean here? :: Something hidden. The number is there, you just can't see it yet.
Q Is the game about knowledge? :: No, it is about luck, with a little thinking about where to guess. If you want to win by knowing, play [Quiz](@quiz).
Q Why did I get fewer coins than a friend? :: They were probably closer to the number. The closer, the more.

@ luck clinko-dice-coin-balloon
T Dice, Flip the Coin and Balloon Pop in Clinko: All Rules
H Dice, coin and balloons: three quick games of luck
S Odd or even, coin or diamond, or which balloon? Three games that take ten seconds each. Here are the rules, what a win brings and which suits you.
? Which bet on the die wins more often? | One exact number | *Odd or even :: Three of six sides against one of six. > 1
? The coin fell on the same side four times. And now? | The other side is due | *Still half and half :: A coin does not remember anything. > 2
? How many balloons can you pop per round? | *One | All of them :: One tap, one balloon, one result. > 3
# Dice: safe or brave
Bet on odd or even and you are right in half of all throws: 1 to {oddMax} coins. Bet on one exact number and you are right once in six throws, but it brings 5 to {dieMax} coins.
# Flip the Coin: one of two sides
Choose the coin side or the diamond side and flip. Half and half, every single time. A right guess brings 1 to {coinMax} coins.
# Balloon Pop: choose one
Several balloons float in front of you and some hold coins, 1 to {balloonMax}. Pop one and see. Colour and place say nothing about what is inside.
# Which one suits you?
| If you like ... | Play
| Quick and simple | Flip the Coin
| Choosing your own risk | Dice
| A little surprise | Balloon Pop
| Deciding by yourself | [Quiz](@quiz) or [Tic Tac Toe](@tictactoe)
Each round costs {play} diamonds. The result is drawn on our server, so there is no trick on the phone.
# Play it smart
g True or false? | True | False
n After five losses a win is due :: Each round is new. Nothing is owed to you.
y Exact numbers on the die win less often, but bring more :: One side of six instead of three of six.
y You can stop at any time :: Unused diamonds stay in your account for tomorrow.
Q Which game brings the most coins? :: One round of Tic Tac Toe on hard or a good quiz. Games of luck are meant for in between.
Q Are the results fair? :: They are drawn on our server at random, the same way for everybody.
Q Can I lose coins? :: No. A round costs diamonds, never coins.

@ future clinko-future-games
T Future Games in Clinko: Stories in Which You Decide
H Future Games: short stories, and you decide how they go on
S Future Games are stories to tap through. You read, you decide, the story goes on. There are no coins in them, just a good break for {story} diamonds.
? What do you collect in Future Games? | Coins | Diamonds | *Nothing, it is a story :: This is the one corner of Clinko that is only for fun. > 1
? What does a story cost? | *{story} diamonds | {play} diamonds :: Less than the other games. > 1
? Can you choose wrongly? | Yes | *No, every way goes on :: Each decision simply leads somewhere else. > 2
# What it is
Everywhere else in Clinko a round ends after seconds. Here you take your time: a little scene, a question, and two or more ways to go on. A story costs {story} diamonds and brings no coins. We say so openly, so that nobody waits for them.
# How to play
+ Choose Future Games on the Games screen.
+ Read the scene and tap your decision.
+ See what comes of it, and decide again.
Want to know what would have happened? Play it once more and take the other way.
# When it is the right game
- You have two minutes and don't want to compete.
- You have a few diamonds left and all your tasks are done.
- You like the "what if" more than the "how many".
! Collecting for the leaderboard? Then play [Tic Tac Toe](@tictactoe) or [Quiz](@quiz) instead and come here afterwards.
# Did you know?
= Why stories in a rewards app? :: Because not every break needs a score. Some people open Clinko just for this.
= Is it a game of luck? :: No. Nothing is drawn. The story follows your decisions.
Q Do I get coins at the end? :: No. Future Games are the only game without a prize.
Q Can I read a story again? :: Yes, as often as you like.
Q Are the stories suitable for everybody? :: Clinko is for people of 18 and over, and so are the stories.

@ leaderboard clinko-leaderboard-top-3
T Clinko Leaderboard: How to Reach the Top 3, and the Prizes
H How to reach the top of the Clinko leaderboard
S Collect the most coins between Monday and Sunday. Worldwide, first place gets {first} coins, second {second} and third {third} coins plus {thirdGems} diamonds.
? What decides your place? | Diamonds | *Coins collected this week | Days in the app :: All coins of the week count, from Monday on. > 2
? Which list has the prizes? | *Global | Your country :: The country list is there to compare. Prizes and crown belong to the worldwide top three. > 1
? What happens every Monday? | Nothing | *All start again at zero :: So everybody has a new chance each week. > 3
# The prizes for first, second and third
| Place worldwide | Prize
| 1st | {first} coins and the crown
| 2nd | {second} coins
| 3rd | {third} coins and {thirdGems} diamonds
After the week has ended, open **Claim Rewards**, watch one video and collect your prize. It does not arrive by itself.
# What counts and what doesn't
| Counts | Doesn't count
| Coins from games | The welcome bonus
| Daily and hourly bonus | Gifts from events
| Tasks, surveys, offers | Corrections by our team
| Coins for invited friends | Diamonds
# When the week begins and ends
The week begins on Monday at 00:00 UTC, which is 5:30 in the morning in India. The list is renewed about every half hour, so new coins show up a little later.
% clock week | Until the next start
# A plan for the week
+ **Monday:** start at once. An early lead makes the others work for it.
+ **Every day:** daily bonus, daily tasks, and the hourly chest whenever you pass by.
+ **For the diamonds:** wheel and scratch card first, then spend them on [Quiz](@quiz) and [Tic Tac Toe](@tictactoe), where you decide yourself.
+ **When you have time:** a survey or an offer often brings more than an hour of games.
+ **Sunday:** collect everything that is still waiting. What you don't collect doesn't count.
# What throws you off the list
!! Several accounts, scripts, a changed app or a VPN. Blocked accounts are taken off the list, and the next one moves up.
Q Why is my score different from my coins? :: The list counts what you collected this week. Your balance also holds older coins, and what you redeemed is missing from it.
Q I am first in my country. Do I get something? :: No prize, only the good feeling. Prizes and crown are for the worldwide top three.
Q Two have the same score. Who is ahead? :: Don't count on luck there: a single extra round puts you clearly in front.

@ bonus clinko-daily-bonus-streak
T Clinko Daily Bonus, Hourly Chest and Streak Explained
H Daily bonus, hourly chest and streak: coins for coming back
S Collect the daily bonus once a day and open a small chest every hour. Come back without a gap and bigger chests wait on days 7, 20, 50 and 100.
? How often can you open the hourly chest? | Once a day | *Every hour :: It is small, but it adds up. > 2
? You miss one day. What happens to your streak? | It takes a break | *It starts again at day 1 :: Only days in a row count. > 3
? On which day does the first streak chest wait? | Day 3 | *Day 7 | Day 30 :: Then on days 20, 50 and 100. > 3
# The daily bonus
Open the app, tap the daily bonus, done. At the moment it is {daily} coins. After that it says "come back tomorrow", and the day after you can collect again.
# The hourly chest
A second little chest fills up again every hour. {hourly} coins are not much. Five times on a normal day are as many as the daily bonus, and it takes a few seconds.
# The streak: 7, 20, 50, 100
Every day on which you collect the daily bonus makes your streak one longer. On days 7, 20, 50 and 100 a chest opens, after a video. One missed day sets you back to day 1.
= Day 7 :: The first chest. One week without a gap, and most people already stop before it.
= Day 20 :: By now it is a habit. Collect while the kettle boils.
= Day 50 :: The third chest. Few come this far.
= Day 100 :: The last one. After that the path starts from the beginning.
# How not to forget
X Tie it to something you do anyway, like the first tea of the day
X Allow notifications for Clinko in your phone
X Collect in the morning, not just before midnight
X On a journey: collect before you switch on flight mode
Q Do the bonuses count for the leaderboard? :: Yes. Daily bonus, hourly chest and streak chests all count for the week.
Q Can I make up for a missed day? :: No. The streak begins again, and the chests can be reached again.
Q When does a new day begin? :: At midnight in India. Elsewhere that is another time of day, for example the evening before in Europe.

@ tasks clinko-tasks
T Clinko Tasks: Daily, Weekly and Hot Tasks Explained
H Tasks in Clinko: coins for things you do anyway
S There are daily, weekly and hot tasks. Many finish themselves while you play. Read them first, then play, and one round counts twice.
? When is the best time to look at the tasks? | *Before you play | After you play :: Then the same rounds count for a task as well. > 1
? How often can you do a hot task? | Every day | Every week | *Once :: Hot tasks are one-time things. > 2
? The task is done. Are the coins there? | Yes, by themselves | *Only after you collect them :: Tap on it before the day or week is over. > 3
# Read first, then play
"Play three rounds of Quiz" is no extra work if you wanted to play Quiz anyway. So open the tasks first and choose your games to match. That is the whole trick.
# Three kinds
| | New | What it is
| Daily | Every night at 12 in India | Small things for one day
| Weekly | Monday, 12 at night in India | More rounds, more coins
| Hot | Once each | For example following a channel or trying something new
% clock day | New daily tasks arrive in
# How to collect
+ Open the task. The button **? Rules** explains exactly what counts.
+ Do it. The bar shows how far you are.
+ Collect the coins. Some tasks ask for one or more videos first, and the number is shown beforehand.
# Three mistakes
= Collecting tomorrow :: A daily task is gone at midnight in India, with its coins. Collect on the same day.
= Not reading the rules :: "Win three rounds" is not the same as "play three rounds".
= Leaving weekly tasks for Sunday :: Then it is a mountain. A little every day is nothing.
Q My task does not move. Why? :: Only what you do after the task has begun counts. Open the list again after a round, it needs a moment.
Q Do tasks count for the leaderboard? :: Yes, their coins count fully.
Q Are there tasks that cost something? :: No. Nothing in Clinko asks for a payment.

@ diamonds clinko-diamonds
T Clinko Diamonds: How to Get More and Spend Them Well
H Diamonds in Clinko: where they come from, where they should go
S Diamonds are your tickets for the games. You get them from the wheel and the scratch card, free of charge, and most rounds cost {play}.
? How can you get diamonds? | Buy them | *Wheel and scratch card :: They can't be bought, not even with coins. > 1
? You have {play} diamonds left. What brings the most? | Another game of luck | *A game in which you decide :: In Quiz and Tic Tac Toe you have the result in your own hands. > 3
? Do unused diamonds disappear overnight? | Yes | *No :: They stay in your account. > 2
# Where diamonds come from
| From | How many
| Wheel | 1 to {spinMax}, free
| Scratch card | 1 to {scratchMax}, free
| Third place on the leaderboard | {thirdGems}, together with coins
# What a round costs
| Game | Diamonds
| Quiz, Tic Tac Toe, Latent | {play}
| Dice, Flip the Coin, Balloon Pop | {play}
| Future Games | {story}
| Wheel, scratch card | Free
The numbers can change. What stands on the button in the app is what counts. Unused diamonds stay where they are.
# Spend them where you decide
In a game of luck chance decides. In [Quiz](@quiz) and [Tic Tac Toe](@tictactoe) you do. So if you want coins, take your diamonds there first and keep one round of luck as dessert.
# Out of diamonds?
+ Spin the wheel, then scratch a card.
+ Meanwhile do what needs none: [daily bonus, hourly chest](@bonus), [tasks](@tasks), a survey.
+ Come back later. Nobody has to play through.
!! Pages with "unlimited Clinko diamonds" are always fake. Diamonds are kept on our server, not in the phone, so no generator can add any. They only want your account.
Q Can I turn diamonds into rewards? :: No. Rewards are chosen with coins. Diamonds only start rounds.
Q Can I send diamonds to a friend? :: No, everybody collects their own.
Q Why is there no button to buy some? :: On purpose. Nobody should pay for a game that promises a reward.

@ invite clinko-refer-friends
T Clinko Refer and Earn: How Your Code Brings {friend} Coins
H Invite friends to Clinko: how the code really works
S For every friend who joins with your code, plays a game and collects a first coin, you get {friend} coins. Chests wait at 5, 10, 15, 25 and 50 friends.
? When do your {friend} coins arrive? | When the friend installs | *When the friend has the first coin :: An installed app alone is not enough. > 1
? When can a friend enter your code? | At any time | *Before their first coin :: So send the code together with the link. > 2
? Can you invite yourself with a second account? | Yes | *No, both can be blocked :: One person, one account. > 4
# How it works
+ Open **Refer & Earn** and share your code.
+ Your friend installs Clinko and enters the code.
+ Your friend plays a game and collects a first coin.
+ You get {friend} coins.
# Why so many codes come to nothing
The code can only be entered **before the first coin**. Most people start playing at once and look for the code later, and then it is too late. So write it in the same message as the link, and say: "Enter the code first."
# The chests for more friends
| Friends | Extra coins at the moment
| 5 | 50
| 10 | 100
| 15 | 150
| 25 | 250
| 50 | 500
Only friends who really play count for the chests.
# Whom to ask, and how
g Would you do it? | Yes | Better not
y Send it to friends who like small games :: They will really play, and only that counts.
n Post the code under strangers' videos :: That is spam. It annoys people and rarely brings anybody.
n Create second accounts yourself :: We notice, and all of them can be blocked.
y Say honestly that it is a small extra :: Nobody is disappointed later, and your friend stays.
Q Does my friend get something extra for the code? :: Not at the moment. The {friend} coins go to the one who invited.
Q The friend has joined, but I see no coins. :: Probably the first coin is still missing, or the code was entered too late. Ask how far they are.
Q Do these coins count for the leaderboard? :: Yes, in the week in which they arrive.

@ redeem clinko-redeem-rewards
T How to Redeem Coins in Clinko: Steps, Time and Tips
H From coins to a reward: how redeeming works in Clinko
S Open the Rewards tab, choose a card and enter your details. A request usually takes {daysFrom} to {daysTo} business days. Which rewards exist depends on your country.
? Where do you see what is open for you? | On this website | *On the Rewards tab in the app :: It shows what exists in your country, and nothing else. > 1
? How long does a request usually take? | A minute | *{daysFrom} to {daysTo} business days :: People look at every request. In some cases it takes up to {daysMax}. > 3
? Who may ask you for a password or a code? | Our support | *Nobody :: We never do. Whoever asks is not from us. > 4
# What is open in your country
We open rewards country by country, and India was first. The Rewards tab always shows the current state. If it is still empty for you, you can play and collect already, your coins stay.
# How to redeem
+ Open the **Rewards** tab. The smallest card is {card} coins at the moment.
+ Choose a card and the way that suits you.
+ Enter your details carefully. We ask for them every time and do not keep them in your account.
+ Look at everything once more and send the request. The coins are taken from your balance at that moment.
# How long it takes
You find every request under **History** with its state. Usually it takes {daysFrom} to {daysTo} business days, in some cases up to {daysMax}, because we check that everything is fair. If a request can't be fulfilled, you read there why.
# Before you tap on send
X Name and details are written exactly as they should be
X No VPN is running
X I use one account only
X Nobody has asked me for a password or a code
Q Why is my request still being checked? :: That is normal in the first two weeks. After that, write to us in the support chat and name the day of the request.
Q I typed something wrong. What now? :: Write to support at once. As long as it is being checked we can often still help.
Q When does my country follow? :: We only name a country when it is open. Look at the Rewards tab from time to time.

@ rules clinko-rules-what-is-allowed
T Clinko Rules: What Is Allowed and What Gets You Blocked
H What you may do in Clinko, and what gets an account blocked
S One person, one account, no VPN, no tricks. Whoever plays normally will never notice these rules. Here is all of it in two minutes.
? How many accounts may one person have? | *One | Two | As many as they like :: One person, one account. > 1
? The app does not open. What is the first thing to check? | The battery | *Whether a VPN is on :: With a VPN Clinko stays closed. > 2
? Somebody sells a "Clinko mod" with free coins. What is it? | A bargain | *A trap :: Coins are on our server. A changed app can only steal your account. > 3
# Allowed or not?
g Decide for yourself | Allowed | Not allowed
y Playing as long as you like :: There is no limit from our side. Breaks are still a good idea.
n Opening a second account for more bonuses :: One person, one account. Otherwise all of them can be blocked.
y A brother and a sister, each with their own phone and account :: Two people, two accounts. That is fine.
n Playing with a VPN :: The app does not open with one.
n Letting a program tap for you :: Our server notices such patterns.
y Asking support when something is unclear :: Always. That is what the chat is for.
# Why no VPN and no emulator
Advertisers pay for real people in a real country. With a VPN, a rooted phone or an emulator on a computer nobody can tell, and then nobody pays. So the app stays closed in these cases. Switch the VPN off, open Clinko again, done.
# What gets you blocked
- Several accounts of one person
- Changed versions of the app, "mods", tapping programs
- Invented answers in surveys
- Inviting yourself with your own code
!! A blocked account can't play or redeem any more and leaves the leaderboard. It is not worth it.
# Leaving is easy too
You can delete your account in the app yourself. We send a code to your email so that nobody else can do it for you. While a request for a reward is still being checked, finish that first.
Q I was blocked and did nothing. What now? :: Write to support and tell us what happened. A person looks at it.
Q May I use Clinko under 18? :: No, Clinko is for people of 18 and over.
Q May I play on two phones? :: With the same account, yes. On a new phone you may have to confirm that it is you.

@ a-start arrow-puzzle-first-steps
T Arrow Puzzle for Beginners: Rules and Your First Levels
H Arrow Puzzle for beginners: the rules in two minutes
S Tap an arrow and it flies off the board, if nothing stands in front of its tip. Clear all arrows and the level is done. No clock, no dead ends.
? When can an arrow leave? | Always | *When the way before its tip is free :: Only the way in front matters, not what is behind. > 1
? How much time do you have? | One minute | *As much as you like :: There is no clock in Arrow Puzzle. > 3
? Can you spoil a board? | *No | Yes, with a wrong order :: An arrow that leaves only makes room. > 3
# The one rule
Every arrow looks in one direction. Follow it with your eyes from its tip to the edge. Is nothing in the way? Tap. Is another arrow there? Then that one has to go first.
# Try it
% board 1,2 | Two real boards from the game
# What can go wrong
A wrong tap costs one of your three hearts, and the arrow comes back. That is all. There is no clock, and there is no dead end: every arrow that leaves only makes more room. So a board can always be solved, whatever you have tapped before.
# Three tips for the first evening
+ Look at the edges first. Arrows that point outwards there are almost always free.
+ After each arrow, look at the place it left. Its neighbour is often free now.
+ Stuck? Take a hint. You have three per level, and they are there to be used.
! The game is in testing right now and not yet open to everybody in the store. [About the game](/products/arrow-puzzle)
Q Does Arrow Puzzle cost anything? :: No, it is free.
Q Can I play without internet? :: Yes. The levels work offline. Only the shop needs a connection.
Q What comes after the first levels? :: Bigger boards: from 7 arrows up to 79. Then the [tips for hard levels](@a-hard) help.

@ a-stars arrow-puzzle-stars-and-ranks
T Arrow Puzzle: How to Get 3 Stars, XP and the Highest Rank
H Hearts, stars and ranks in Arrow Puzzle
S Stars are the hearts you have left at the end: no wrong tap means three stars. Every cleared level also brings XP, and XP lifts you from Rookie to Mythic.
? You tapped wrong once. How many stars? | Three | *Two | One :: Three hearts minus one. > 1
? What do you get for replaying a level? | Nothing | *Golden arrows again :: One for each star, every time. XP comes only once. > 2
? What is the highest rank? | Hero | Champion | *Mythic :: It begins at 12,200 XP. > 3
# How to get three stars
You begin every level with three hearts. Each wrong tap costs one, and what is left at the end are your stars. So three stars don't mean fast, they mean careful. Look twice, tap once. A hint costs no heart.
# What a level brings
| For | XP
| Clearing the level | {xpLevel}
| Every arrow on the board | {xpArrow}
| Every star | {xpStar}
Clearing a board of 40 arrows with three stars brings 130 XP and 3 golden arrows. XP comes once for each level, golden arrows every time.
# The ten ranks
| Rank | From XP
| Rookie, Scout, Ranger | 0, 220, 700
| Ace, Master, Hero | 1,500, 2,600, 3,900
| Legend, Champion | 5,200, 7,400
| Titan, Mythic | 9,800, 12,200
# Climb faster
= Go forward :: XP comes from new levels, and later boards have more arrows. So each new level is worth more than the last.
= Go back for missing stars :: Every star you did not have yet adds {xpStar} XP, on old levels too.
= Don't rush :: There is no clock. A lost heart costs a star, a slow look costs nothing.
Q Do I lose stars when I play worse the second time? :: No, your best result stays.
Q What happens without hearts? :: The level is lost and you play it again. Nothing else is taken from you.
Q Can everybody become Mythic? :: Yes. Three stars on all 100 levels bring 14,072 XP, more than you need.
Q Do hints cost a star? :: No. Only wrong taps do.

@ a-shop arrow-puzzle-golden-arrows-shop
T Arrow Puzzle Golden Arrows: How to Get and Use Them
H Golden arrows: how to collect them and what to do with them
S Every star of a cleared level is one golden arrow, every time you play. In the shop you turn them into colours, trails, effects and the 3D board.
? How many golden arrows does a level with three stars bring? | One | *Three | Ten :: One for each star. > 1
? Can you buy golden arrows? | Yes | *No, only collect them :: They only come from playing. > 1
? Where do you put on what you have bought? | *Under Customize | It happens by itself :: The shop sells, Customize puts it on. > 2
# Where they come from
| For | Golden arrows
| Every star of a cleared level | 1
| Clearing the last level of a land, once | {landGift} extra
You can repeat any level, and it counts each time. They can't be bought, and outside the game they are worth nothing. They are there to make your game look like yours.
# What is in the shop
There are 162 things in 24 kinds: colours for the arrows, tips and tails, trails, sounds, backgrounds and more. Buy in the shop, then open **Customize** to put it on. You can change it as often as you like.
# The 3D board
For {board3d} golden arrows, once, you get the board in 3D. The arrows then lie in front of you like on a table. The puzzle stays the same, and you can switch back to flat at any time.
# What to buy first?
- **The 3D board,** if you want to see the biggest change at once.
- **A trail,** because you see it with every single arrow.
- **Colours,** if you have trouble telling the arrows apart.
! Nothing in the shop makes a level easier. It is only about looks and sound, and that is on purpose.
Q Do I need the internet for the shop? :: Yes, for buying. Everything you own then works offline as well.
Q How do I collect quickly? :: Repeat levels that you clear with three stars without thinking.
Q Are my things gone when I change my phone? :: No, if you are signed in. They belong to your account.

@ a-lands arrow-puzzle-ten-lands
T Arrow Puzzle Lands: 100 Levels from Deep Sea to Castle
H Ten lands, a hundred levels: the journey through Arrow Puzzle
S From the deep sea to the golden castle: every land has ten levels, its own pictures and a badge at the end. The boards grow from 7 to 79 arrows.
? How many levels does each land have? | Five | *Ten | Twenty :: Ten lands with ten levels make a hundred. > 1
? How does the next level open? | With golden arrows | *By clearing the one before :: One after the other. You can't buy your way ahead. > 2
? What waits at the end of a land? | *A badge and golden arrows | Nothing :: And the way into the next land. > 2
# The ten lands
| Levels | Land
| 1 to 10 | Deep sea
| 11 to 20 | Sunny island
| 21 to 30 | High hills
| 31 to 40 | Open sky
| 41 to 50 | Outer space
| 51 to 60 | Land of sweets
| 61 to 70 | Frozen land
| 71 to 80 | Dino valley
| 81 to 90 | Magic forest
| 91 to 100 | Golden castle
# How you move on
Clear a level and the next one opens. After the tenth level of a land you get its badge and {landGift} golden arrows, once. Then the next land begins, with new pictures: every board is a drawing made of arrows, from a drop to a dragon.
# Where it gets hard
= Levels 1 to 10 :: 7 to 23 arrows. Made for learning.
= Level 32, the kite :: Here only two arrows are free at the start for the first time.
= Level 49, the galaxy :: Out of 41 arrows just one can leave first.
= From level 71 on :: 59 arrows and more. Now order helps more than speed.
# If one level won't go
+ Take a hint. It shows an arrow that is free.
+ Put the phone away for a while. It sounds silly, and it works.
+ Look at the solution: the [level guide](/products/arrow-puzzle/levels) (in English) has a drawing with the order for all 100 boards.
Q Can I skip a level? :: No, but every level can be solved, and the solutions are on our website.
Q Can I go back to an earlier land? :: Yes, at any time, and every cleared level brings golden arrows again.
Q Will there be more lands? :: We begin with 100 levels. More will come when many people have reached the castle. You can try the [last level](@a-levels) already.

@ a-hard arrow-puzzle-hard-levels
T Arrow Puzzle Hard Levels: How to Solve a Full Board
H Hard levels in Arrow Puzzle: how to find a way into a full board
S On a hard board only one or two arrows are free at the start. Look for them along the edge, then follow the gap that each arrow leaves behind.
? Fifty arrows, one is free. Where do you look? | In the middle | *Along the edge :: The way out is shortest there. > 1
? An arrow is blocked. What do you follow? | Its tail | *The arrow that blocks it :: That one has to go first. Ask the same question again there. > 2
? What is worth more on a big board? | Speed | *A fixed order :: There is no clock, but there are only three hearts. > 3
# First the edge, then the inside
Go once around the board with your eyes. An arrow that points outwards and lies at the edge has the shortest way, and mostly it is free. On the fullest boards of the game exactly one is free at the start, so take your time for the first look.
# Walk backwards from the blocked one
+ Choose an arrow that you want to get rid of.
+ Look at what stands in front of its tip. That arrow has to go first.
+ Look at what stands in front of that one, and so on.
+ The last one in the chain is free. Tap it, and the chain comes apart from behind.
# Try it on level 49
Of 41 arrows only one can leave at first. After that the board opens bit by bit, like a knot that has come loose.
% board 49 | The galaxy, one of the fullest boards
# Five mistakes that cost hearts
= Tapping because it "looks free" :: Follow the line right to the edge. Long arrows often lie across it far away.
= Jumping around the board :: Stay where you just removed one. That is where something new is free.
= Only looking at the tip of long arrows :: Their body bends around corners and blocks several others.
= Saving the hints :: You have three per level, and they are gone at the end of it. Use them.
= Playing on when annoyed :: Three hearts are gone in ten seconds. The board will wait.
Q Is there a level that can't be solved? :: No. Every board has been checked, and an arrow that leaves can only make things easier.
Q Do these tips work for other arrow games too? :: Yes, for all with the same rule. More in [seven tricks for arrow puzzles](@arrows).
Q Which is the hardest level? :: The biggest has 79 arrows. Many find the ones with a single free arrow harder, such as 49 or 68.

@ quiz-legit quiz-and-earn-app-real-or-fake 2026-12-30
T Quiz and Earn App: Real or Fake? How to Tell in Two Minutes
H Quiz and earn apps: which ones are real, and which are fake?
S There are both. A real one is free, lives from ads and names its minimum from the start. A fake one wants an entry fee, or moves the finish line when you get close.
D Is a quiz and earn app real or fake? Who pays for the rewards, what an entry fee means, six signs to look at, and a test that shows you the truth in a day.
? Who pays for the rewards in a genuine free quiz app? | The players who lose | *Companies that show ads there :: That is why a video often plays before a prize. > 1
? A quiz wants a small entry fee. What is it then? | A quiz like any other | *A game for stakes :: You can lose there even when you know a lot. > 2
? When should you redeem for the first time? | When a lot has come together | *As soon as the smallest reward is possible :: Small and early shows whether it works. > 4
# Where the rewards come from
A free quiz app shows you videos and banners. Companies pay for them, and a part of that goes into the rewards. So the rewards are small. If an app promises a wage for five questions, that money has to come from somewhere, and mostly it comes from people like you.
# Free quiz or quiz with an entry fee
| | Free quiz | Quiz with an entry fee
| What you pay | Nothing, ever | Something before each round
| Where prizes come from | Ads | The fees of those who lose
| What you can lose | A little time | Your money
| The law | Usually no problem | Restricted or forbidden in many places
!! A fee stays a fee, even if the app calls it "refundable", "a deposit" or "a bonus you get back". Leave it.
# Six signs to look at
g What does it speak for? | Real | Fake
y The minimum for a reward is written down before you begin :: Whoever has nothing to hide says it early.
n The balance grows fast for two days, then hardly at all :: You are supposed to stay because you are "nearly there".
y A wrong answer takes nothing away from you :: In a free quiz you can only collect, never owe something.
n You have to invite five people before you can redeem :: Then your friends are the price.
y The company has a name, an address that answers and a privacy policy :: You know whom to ask when something goes wrong.
n The app comes as a file from a chat group :: Nobody has checked it.
# The test that shows it in a day
+ Play three rounds and write down what you got for them.
+ Look up the smallest reward and work out how many days you need for it.
+ Redeem as soon as it is possible, however small it is.
+ A fee appears, or the minimum has moved? Delete the app and say so in a review.
# And the quiz in our own app?
[Clinko](@clinko) has a quiz too, so test us in the same way. A round has five questions with twenty seconds each and costs {play} diamonds, which the free wheel gives you. A wrong answer takes nothing away. All about it: [the quiz in Clinko](@quiz). For apps of every kind there are [ten quick checks](@legit).
Q Which quiz and earn app is real? :: We don't name winners, because an app can change its rules overnight. Go by the six signs and by the newest reviews, not by a list in a video.
Q Why do I get less after a few days? :: Many apps are generous at the beginning so that you stay. In a genuine one the rules on the page still say the same as on the first day.
Q Is a quiz app allowed to read my SMS? :: It has no reason to. One-time codes from your bank arrive there. Say no, and if the app won't work without it, remove it.
Q Can I make a living from quiz apps? :: No. They are a pastime with a small extra. Whoever promises more wants something from you.

@ withdraw instant-withdrawal-earning-apps 2026-12-30
T Instant Withdrawal Earning Apps: What Is True, What Is a Trap
H "Instant withdrawal" in earning apps: what is really behind it
S "Instant" mostly stands in the advert and not in the rules. Serious apps look at requests first, and that takes days. What counts is a written minimum and a written time.
D Earning apps with instant or daily withdrawal: why serious ones need a few days, which four promises are a trap, and what to look up before you start.
? Why does a genuine app need time for a request? | It hopes that you forget it | *It checks for cheating :: Without a check, robots would take everything. > 1
? "Instant, just pay the processing fee." What is that? | Quick service | *The trap itself :: After the fee comes the next fee. > 2
? What do you look up before you install? | The number of downloads | *The minimum and the time :: Both have to be written down somewhere. > 3
# Why it takes a few days
+ You send a request, and the amount leaves your balance.
+ The app looks at it: one person, one account, no robot, no tricks with the phone.
+ The reward is ordered and sent.
+ You get a message.
Each of these steps can take a day or more, and nobody works on some of those days. The advertising companies, too, pay the app only weeks later. So a week or two is normal and not a bad sign.
# When "instant" is a trap
= "Instant, you only pay the processing fee" :: The fee is the whole business. Nothing comes after it but the next fee.
= "Instant from level 50" :: The level grows with you. Shortly before 50 the steps become tiny.
= "Daily withdrawal, a fixed sum every day" :: Ads don't bring a fixed sum, so nobody can promise you one.
= "Instant for VIP members" :: You would be paying to get what is already yours.
# Four things to look up first
| What | A good sign | Be careful
| Minimum | Written down, and you can get there | You only see it when you are close
| Time | "Up to so many days" | "Instant", or nothing at all
| Fee | None | Any fee, however small
| Old balance | It stays, or a date is named | It disappears without a word
# So that nothing holds it up
X Name and details are spelled exactly right
X One account only, on one phone
X VPN is switched off
X The first request is a small one
X A picture of the request with the date is saved
# How long it takes in our own app
In [Clinko](@clinko) a request usually takes {daysFrom} to {daysTo} business days, in some cases up to {daysMax}. That is not instant, and that is why we say it before you begin. The smallest card is {card} coins at the moment, there is no fee, and what is open depends on your country. The steps are here: [how redeeming works](@redeem).
Q Are there apps with a real instant withdrawal? :: Some send small gift cards within minutes once they know an account. The first request is checked nearly everywhere. Believe the written rules, not the advert.
Q My request has been pending for a week. Is it a scam? :: Not necessarily. Count business days and compare them with the time in the rules. If that is over, write to support and name the day of the request.
Q Do I have to pay tax to get my balance? :: Never to the app and never in advance. That sentence is one of the oldest tricks there is.
Q What if the app wants a code from my SMS? :: Stop. Nobody needs a one-time code to send you something. More about it: [real or fake](@legit).

@ a-levels arrow-puzzle-how-many-levels 2026-12-30
T How Many Levels Are in Arrow Puzzle? Play the Last One Here
H How many levels does Arrow Puzzle have, and what is the last one?
S Our Arrow Puzzle has 100 levels in ten lands. The last one is level 100, the castle, with 71 arrows. You can play it right here on this page.
? How many levels are there? | 50 | *100 | They never end :: Ten lands with ten levels each. > 1
? How many arrows are free at the start of the last level? | None | *Three | Twenty :: Find them, and the rest follows step by step. > 2
? Which board has the most arrows? | The last one | *Level 95, the shield :: The castle isn't the fullest board. > 3
# One hundred, and which game we mean
Several games are called Arrow Puzzle or something close to it, and some have many more boards. This page is about ours: Arrow Puzzle by AKgroupz for Android. It has 100 boards, each one a picture made of arrows, and ends with level 100.
# Play the last level here
This is the real board of level 100, the castle: 71 arrows, and three of them can leave at the start. Here you have no hearts to lose, so try as long as you like.
% board 100 | Level 100, the castle
# The records among the hundred
| Record | Level | How many
| Fewest arrows | 1, the drop | 7
| Most arrows | 95, the shield | 79
| Longest way to an empty board | 97, the rook | 33 rounds
| Only one free arrow at the start | 49, 56, 57, 62, 65, 68, 75 | 7 levels
| All boards together | 1 to 100 | {allArrows} arrows
# How to get to the last level
+ Clear one level after the other. The next one opens when the one before it is done.
+ Stuck? Take a hint. There are three in every level.
+ Still stuck? The [level guide](/products/arrow-puzzle/levels) has the solution for all 100 boards as a drawing.
# And after level 100?
You get the badge of the last land and {landGift} golden arrows. After that, go back to the levels where a star is missing: [stars and ranks](@a-stars). Every level you clear again brings golden arrows too. More boards will come when many people have reached the castle.
Q Is there a level 101? :: Not yet. Level 100 is the end at the moment.
Q Can I skip to the last level in the game? :: No, there the levels open one after the other. Here on this page you can play it right away.
Q Is level 100 the hardest one? :: For many it isn't. Boards with a single free arrow, such as level 49, feel harder. Help for them: [hard levels](@a-hard).
Q How long do you need for all 100? :: We have no measured number yet, because the game is still in testing. The first boards take about a minute, the big ones a good deal longer.

@ promise earn-100-dollars-a-day-app 2026-12-31 long
T Earn $100 a Day With an App? Check Any Promise in Seconds
H "Earn $100 a day" with an app: can that be true?
S Free apps live from ads, and a single video brings them a few cents at most. So every promised sum per day is a number of videos, and you can work it out.
D Apps that promise $100 a day: what one video ad really pays, how many hours it would take, where bigger sums come from, and a calculator for every promise.
? An app promises $100 a day for watching videos. What do you check first? | The stars in the store | *How many videos that would be :: Even at American prices it is more than 3,000 a day. > 1
? What does one watched video bring the app? | About a dollar | *A few cents at most, often far less :: It depends above all on the country. > 3
? Where can a bigger sum really come from? | *Work that somebody needs | More apps at the same time :: No app adds hours to your day. > 4
? You got a small first payout at once. What does it prove? | That the app is genuine | *Very little :: It is the cheapest advert there is, and the deposit comes after it. > 6
# Put the promise to the test
Choose the sum from the advert and what advertisers pay in your country. The calculator is generous: it acts as if the app gave you everything and kept nothing for itself.
% promise | Can a day be that long? | The prices are rough averages for full videos in games. Each video counts as 30 seconds, without a break.
# How the sum works
+ Advertisers pay a price for a thousand videos that are watched to the end.
+ Divide it by a thousand, and you have the price of one video.
+ The app needs a part of that for servers, people and taxes.
+ What is left can become coins or points for the players.
At American prices, $30 for a thousand videos, one video brings 3 cents. For $100 that makes 3,333 videos of 30 seconds each, almost 28 hours. A day has 24. In Brazil or Mexico, at about $3 for a thousand, it would be 278 hours.
# What a thousand videos bring, country by country
| Country | For 1,000 videos | For one video
| United States | $30 | 3 cents
| United Kingdom | $22 | 2.2 cents
| Germany | $14 | 1.4 cents
| France | $10 | 1 cent
| Mexico | $3.40 | 0.34 cents
| Brazil | $3.10 | 0.31 cents
These are [measured averages](https://www.appadrevenue.com/guides/mobile-ad-ecpm-by-country) for games on Android from April to June 2024, rounded. For India, Indonesia or Egypt that list has only an estimate, about $2.50. The country of the phone counts, so nobody in Mexico is paid American prices. And it is what the app gets, not what reaches you.
# Where a bigger sum can come from
| What you do | Who pays | What to expect
| Watch videos, play small games | Advertisers | The smallest amounts, at any hour
| Answer surveys | Companies that want opinions | More for each minute, but only when one fits you: [why surveys end early](@surveys)
| Try out an app or a service | The maker of that app | Once for each offer, often with conditions
| Sell something, do a job | A customer | Real money for real work, and no app does the work for you
The further down the list, the more it brings and the more it asks of you. An advert that promises the sum from the last line for the work from the first one isn't telling the truth.
# Possible or not?
g Six sentences from adverts | Possible | Impossible
y "A small reward after some weeks of playing" :: Small sums add up. That is how genuine rewards apps work.
n "$100 every day, guaranteed" :: Nobody can guarantee it, because nobody knows how many adverts there will be tomorrow.
n "Watch 10 videos and get $10" :: That would be $1,000 for a thousand videos. No advertiser pays that.
y "More in the United States than in Mexico for the same videos" :: Advertisers pay by country, so it is true, even if it feels unfair.
n "Put in $10 today, take out $20 tomorrow" :: Then the money comes from people who pay in after you, until nobody comes any more.
y "One survey can bring more than an hour of videos" :: Often it does. A company pays more for ten minutes of honest answers.
# How these adverts work on you
= A picture of a huge balance :: Made in a minute. A number costs nothing as long as nobody can take it out.
= A famous face recommends the app :: Voices and faces can be made by a computer today. Look at the real page of that person.
= "Only 50 places left" :: An app has no places. The hurry is there so that you don't do the sum.
= "I got my first $5 at once" :: May even be true. It is meant to make you trust them before they ask for a deposit.
# What you can expect instead
An honest app names no sum per day, because it can't know it. It depends on your country, on the adverts of that day and on your time. What it can name is the minimum for a reward, how long a request takes and what exists in your country.
Treat it as a small extra for minutes that would be empty anyway, and decide beforehand how many minutes that will be. In [Clinko](@clinko), our own app, you won't find a promise per day either. What is written down is [how redeeming works](@redeem).
# Before you believe a number
X There is a sum per day in the advert? Then I work it out first
X I know who pays for it
X Nobody wants money from me beforehand
X The minimum for a reward is written down
X I have read the newest reviews and not only the best ones
X I would still like the app if it brought me nothing today
The long version for every app: [real or fake?](@legit)
Q Which app really gives $100 a day? :: None that only shows you videos or small games. Such a sum takes work that somebody pays for: selling, designing, delivering, teaching.
Q How much does an app get for one video ad? :: From about a quarter of a cent in many countries to about 3 cents in the United States, for a video watched to the end. What reaches the player is a part of that.
Q Can I reach the sum with several phones? :: No. Even one phone can't show more than 2,880 videos of 30 seconds in 24 hours, and nearly every app blocks people with several accounts.
Q Is an app with a daily bonus fake then? :: No. A daily bonus of a few points is normal. A fixed amount of money for everybody, every single day, is not.
Q Are "earn $50 a day" apps different? :: It is the same sum with half the videos. At American prices that is still almost 14 hours of watching.
Q I have already paid a deposit. What now? :: Pay nothing more, whatever they write. Call your bank first, then report it. The steps are in [real or fake](@legit).

@ no-invites rewards-apps-without-inviting-friends 2026-12-31 long
T Apps That Pay Without Invites: What Works on Your Own
H Rewards apps without inviting friends: what works on your own
S In a genuine rewards app you don't have to invite anybody. Friends may bring you an extra. If they become the condition for getting your own reward, leave.
D Which apps pay without invites? How to tell a bonus from a condition, five ways that work on your own, and why "bring five friends first" can't work for everybody.
? An app gives you points for each friend. What is that? | *A bonus, and fine | A fraud :: You lose nothing if you don't do it. > 2
? "Invite five friends to unlock your balance." What is that? | A small favour | *A condition nobody told you about :: Genuine apps name their conditions on the first day. > 2
? Everybody must bring five new people. How long can that go on? | For ever | *Only a few rounds :: In round 15 it would need more people than live on earth. > 3
? When can you find out whether an app wants invites? | After some weeks | *Before you begin :: The page for redeeming shows it, and so do the reviews. > 5
# Why every app wants your friends
An app has to be found by people. Adverts for that cost money, and nobody knows whether those who come will stay. A friend who comes because of you often stays longer, and costs the app only a small bonus. That is an ordinary trade. Shops, banks and phone companies do the same.
So a page called "Invite friends" says nothing bad about an app. What counts is what happens to those who never open it.
# Extra or condition: that is the whole difference
| | An extra | A condition
| What it says | "Get a bonus for each friend" | "Invite 5 friends to unlock your balance"
| When you learn about it | On the first day | When you want to redeem
| Without friends you lose | Nothing | Everything you have collected
| What to do | Use it or leave it | Leave the app
!! The most common version: the balance is there, the button is green, and only then a window says that one friend is missing. When the friend has come, another one is missing.
# What if everybody had to invite?
Let everybody bring a few new people and count the rounds. You will see why such a rule can never work for all.
% chain | How far does it go? | Worked out with about 8.2 billion people. In real life it stops much earlier, because friends know the same friends.
With five each, about 80 percent of all people stand in the last round and wait for others who never come. That isn't bad luck, it is built into the rule.
# Five ways that work on your own
| Way | What you do | Good to know
| Games with videos | Play small rounds and collect points | Always there, small amounts: [what a video brings](@promise)
| Daily bonus and tasks | Open the app and do what today asks | The least effort, and it counts days, not friends
| Surveys | Give your opinion | More for each minute, but not every one fits: [why](@surveys)
| Quizzes | Know something and be quick | Only the ones without an entry fee: [how to tell](@quiz-legit)
| Cashback | Buy what you would buy anyway | Only for things you really need
Two of them next to each other are enough. With five apps you reach the minimum in none.
# How to find out before you begin
+ Search the reviews in the store for "invite" and "refer".
+ Read the newest ones first. A rule like this often appears later.
+ After installing, go to the page for redeeming before you play. It should name a number of points and nothing else.
+ Look through the rules for "active friends", "team" and "unlock".
+ Redeem the smallest reward as soon as you can. After that you know it for sure.
# Extra or trap?
g Six sentences you may meet | Extra | Trap
y "A bonus for each friend who plays" :: You get more with friends, but you don't need them.
n "Your balance is ready. Invite 3 friends to release it" :: It is your balance already. Nobody has to release it.
y "Share your code if you like" :: Nothing happens if you don't.
n "With VIP you don't need any friends" :: Now you would be paying to get what you have collected.
n "Only one friend is missing", for days :: The number is meant to stay close, never to reach zero.
y "Invited friends must be real players" :: Good. It keeps out people who invite themselves.
# If you do want to invite somebody
- Only people who like small games. The others install it for you once and never open it.
- Say honestly what it is: a small extra, paid for by ads.
- Not under strangers' videos and not in groups about something else.
- Never a second account of your own. Apps notice it, and all accounts can be blocked.
- No children. Most of these apps are for adults only.
# And in our own app?
In [Clinko](@clinko) nobody has to invite anybody. The wheel, the games, the quiz, the tasks, the daily bonus and the leaderboard all work alone, and for [redeeming](@redeem) you need coins, not friends. If you do invite somebody who really plays, you get {friend} coins for it: [how the code works](@invite).
Q Which app pays without inviting anyone? :: Every genuine rewards app does. Look at its page for redeeming: if only a number of points stands there, you can reach it alone.
Q Why does my app suddenly want invites? :: Either the rule was hidden from the beginning, or it is new. Both are reasons to redeem what you can and leave the rest.
Q Is "refer and earn" a pyramid scheme? :: A bonus for a recommendation isn't. It becomes one when people pay to get in and their money goes to those above them. That is forbidden in many countries.
Q Can I invite myself with a second phone? :: No. Phones, networks and accounts can be compared, and nearly all rules forbid it.
Q Do I have to give the app my contacts? :: No. A code or a link that you send yourself is enough. Say no when an app asks for your address book.

@ surveys survey-apps-why-disqualified 2026-12-31 long
T Survey Apps: Why You Get Disqualified, and What Helps
H Thrown out in the middle of a survey: why it happens, and what helps
S A survey looks for certain people and needs only so many of them. If you don't fit or come too late, it ends. That is annoying, but mostly not a trick.
D Why survey apps disqualify you after a few questions, what "quota full" and "screened out" mean, how to get through more often, and how to tell real ones from fakes.
? A survey sends you away after three questions. What is the usual reason? | Your answers were wrong | *Somebody else was wanted :: There are no wrong opinions, only orders for certain groups. > 2
? What does "quota full" mean? | *Enough people like you have answered | Your phone's memory is full :: You fitted, but you came too late. > 3
? Would it help to say that you are somebody else? | Yes, then more surveys fit | *No, it gets noticed :: The same question comes twice, and the answers don't match. > 5
? Which question has no place in a survey? | Your age | What you earn, roughly | *The number of your bank card :: Nobody needs it for an opinion. > 6
# Who pays for your opinion
+ A company wants to know something, for example which of two bottles people would take from the shelf.
+ It orders answers: 500 people between 25 and 45 who drive a car.
+ A research firm looks for these people and passes the survey on to apps.
+ You answer. The firm looks at whether the answers are complete and make sense.
+ The app is paid for each good set of answers, and a part of it reaches you.
So nobody pays for your time. They pay for a complete set of answers from the right person. That one sentence explains almost everything that is annoying about surveys.
# Be one of a hundred
% sieve | 100 people, one survey, 8 places | 
# What the messages mean
| Message | What it means | What you can do
| "You don't qualify", "screened out" | They are looking for somebody else | Nothing. Take the next one
| "Quota full" | Enough people like you have answered | Start sooner next time
| "Quality check failed" | Too fast, or answers that don't fit together | Read calmly and answer honestly
| "No longer available" | The survey has been closed | Take the next one
| A white page | Connection, VPN or an ad blocker | Switch both off and try once more
Some apps give a few points for being sent away, most give nothing. It is written in their rules. Google says it openly about its own survey app: for questions that only find out whether you fit, [there may be no payment](https://support.google.com/opinionrewards/answer/7378183?hl=en).
# How careless answers are noticed
= You are too fast :: The time for each page is measured. Whoever reads nothing is done in a quarter of it.
= You always tick the same column :: Twenty times "I agree" in a row looks like a thumb and not like an opinion.
= "Please choose blue here" :: A question that is only there to see whether you are reading. Blue is the only right answer.
= Your age changes :: The same thing is asked twice, far apart and in other words.
# What really helps
X My profile is complete and true, and the same everywhere
X I start soon after the survey has appeared
X I have ten quiet minutes and a stable connection
X VPN and ad blocker are switched off
X I read every question, the boring ones too
X Too long for too little? Then I leave it at the start and not in the middle
!! Don't pretend to be somebody else to get in. Later the answers don't fit together, and then you lose the survey and sometimes the account.
# A normal question or a warning?
g Would you answer this? | Normal | Stop
y How old are you, and in which region do you live? :: That is how they find out whether you fit.
y How much does your household earn, roughly? :: Common, in steps. "Prefer not to say" is a complete answer.
n What is the number on your bank card? :: Never. Nobody needs it for an opinion.
n Pay a small fee to unlock better surveys :: You get paid for answers, you don't pay for questions.
n Type in the code you have just received by SMS :: That code opens one of your accounts. It belongs to nobody else.
y Do you own a car, a dog or a dishwasher? :: Sounds odd, but it only sorts people into groups.
# What you give away
A survey costs no money, but it costs something: you tell strangers about yourself. Research firms usually look at groups and not at single people, but no app can see what happens with every answer. So decide for yourself where your line is.
- **Fine to say:** age, region, habits, what you like and don't like.
- **Your own choice:** income, health, politics, religion.
- **Never:** passwords, PINs, codes, card numbers, photos of your ID card.
# Surveys in our own app
In [Clinko](@clinko) the surveys come from partner companies. When one of them sends you away, we can't see the reason, and we don't know beforehand how many will fit you on a given day. The coins are added when the partner reports a finished survey to us. Invented answers are against the [rules](@rules). And if you don't like surveys, leave them out: the games work without them.
Q Why am I disqualified from every survey? :: Mostly because your group isn't being looked for today. Fill in your profile completely, come at another time of day, and look into a second app from another firm.
Q Do I get anything for a survey that threw me out? :: In some apps a few points, in most nothing. It is in the rules. If it happens after 15 minutes, write to the support of the survey company with a screenshot.
Q Are survey apps real or fake? :: Both exist. A genuine one is free, names its minimum and never asks for a card. The [ten checks](@legit) work here too.
Q When do the points arrive? :: Often within minutes, sometimes after days. The firm may look at the answers first, and it can refuse careless ones later.
Q Why do I get so few surveys? :: It depends on your country, your age and on what is being ordered. In countries where few companies ask, there is simply less.
Q Can I answer the same survey twice? :: No, not even through another app. It is noticed, and usually neither of them counts.

@ kinds watch-and-earn-tap-to-earn-real-or-fake 2027-01-02 long
T Watch and Earn, Tap to Earn, Pay to Earn: Real or Fake?
H Watch and earn, tap to earn, pay to earn: which of them are real?
S Ask who pays. For videos, surveys and quizzes somebody does, so small rewards are possible. Nobody pays for tapping. And an app that wants your money first is no rewards app.
D Watch and earn, tap to earn, type and earn, pay to earn: seven kinds of earning apps compared. Who pays, which ones are real, and how to spot a fake in two minutes.
? A tapping app shows you 2,000,000 coins. What are they worth? | About two dollars | *Nobody can say without the rate :: A number without an exchange rate is only a picture. > 3
? Who pays when you watch a video in an app? | *The advertiser | The other players :: A small amount for each video that is watched to the end. > 1
? You have to buy a plan before you can earn. What is that? | An investment | *A reason to leave :: Then the money comes from people like you, and not from advertisers. > 5
? What shows you fastest whether an app is real? | The number of its stars | *Redeeming the smallest reward :: What has arrived once is worth more than any review. > 7
# Who pays? One question sorts them all
No app can give away more than it gets. So the first question isn't "how much?" but "from whom?". If you find somebody who gains something from what you do, small rewards are possible. If you find nobody, the balance is a drawing.
# Seven kinds at a glance
| Kind | Who pays | Is it real? | Be careful when
| Watch and earn (videos) | Advertisers | Yes, for small amounts | a sum per day is promised
| Play and earn (small games) | Advertisers | Yes, for small amounts | a deposit is asked for
| Quiz and earn | Advertisers | Yes, if it is free | there is an entry fee
| Surveys | Companies that want opinions | Yes, if you fit | somebody asks for a card number
| Tap to earn (tapping coins) | Nobody pays for the taps, only for the ads in between | Mostly just points | the numbers are huge and no rate is written down
| Type and earn (typing, captchas) | Hardly anybody | Mostly a trap | you pay for registration or for "mistakes"
| Pay to earn (plans, VIP levels) | You, and those who come after you | No | always
More about two of them: [why surveys end early](@surveys) and [quiz apps, real or fake](@quiz-legit).
# A million on the screen: what is it worth?
Tapping apps like to count in millions, because it feels like a lot. Move both sliders and see how little the number alone says.
% taps | Coins are not money | Five taps a second with one coin for each. Hardly anybody keeps that up for long.
Before you start, look for one sentence in the app: "so many coins are this reward". If it isn't there, or if it changes while you collect, you are tapping for nothing.
# What is normal in a watch and earn app
- You see a video to the end and get a few coins or points.
- There are fewer videos on some days, because advertisers decide that and not the app.
- The same app brings more in one country than in another.
- There is a minimum for redeeming, and it is written down from the first day.
What one video can bring at most, and why $100 a day is impossible, is worked out here: [check any promise](@promise).
# Why "pay to earn" can't work
A plan costs 10 and promises 2 every day. After five days you have your money back, after that it is a gift. Who gives it? There is no advertiser and no customer, only the next people who buy a plan. When fewer of them come, the app is gone, usually from one day to the next.
!! The first payments often do arrive. They are meant to make you buy the bigger plan and bring your friends. That an app has paid once proves nothing here.
# Real or fake?
g Six sentences from adverts | Can be true | Hands off
y "Watch videos and collect points for vouchers" :: Advertisers pay for it. The amounts are small, but the trade is honest.
n "Every tap is real money" :: Nobody pays for a tap. At best it is points, and only their rate says what they are worth.
n "Level 2 costs 20 and brings 5 every day" :: That is a plan, whatever it is called. Your money is the income.
y "Surveys bring more than videos" :: Often that is so, for each minute. But you won't fit every survey.
n "Type 100 captchas, registration 5" :: Whoever has work for you doesn't ask for an entry fee.
n "Your balance is free once you have paid the tax" :: Nobody who owes you something asks for money first. It would simply be taken off.
# Two minutes before you install
+ Write down in one sentence who pays. If you can't, leave it.
+ Look for the rate and the minimum: how many points for which reward?
+ Search the newest reviews for "withdraw", "fee" and "level".
+ Look at the developer: is there a website, an address, other apps?
+ Collect only up to the smallest reward and redeem it. After that you know.
All ten checks with a test to click through: [is this app real or fake?](@legit)
# Which kind is our own app?
[Clinko](@clinko) is play and earn: nine quick games, a daily quiz, tasks and surveys from partners. Advertisers and survey companies pay for it, there is nothing to buy, and the rate stands in the app before you play. How that works is written here: [redeeming](@redeem).
Q Is a watch and earn app real or fake? :: Both exist. A real one shows ordinary adverts, gives small amounts and names its minimum. A fake one promises a fixed sum per day or asks for a fee before you can redeem.
Q Is tap to earn real or fake? :: The tapping is real, the value mostly isn't. Nobody pays for taps, so the coins are only worth something if the app names a rate and keeps to it. Redeem early or don't begin.
Q Is pay to earn legit? :: No. If you have to pay before you can earn, your payment is the income. That can go well for the first ones and ends badly for everybody else.
Q Are typing and captcha jobs real? :: A few exist and bring very little. As soon as registration, training or "mistakes" cost money, it is a trap.
Q Which kind brings the most for a minute? :: Usually surveys, if one fits you. Videos and small games bring less, but they are always there.
Q Are these apps safe for my phone? :: Free ones from an official store are usually harmless. Never install a file from a chat, and never give an app your SMS, your screen or your codes.
`;
