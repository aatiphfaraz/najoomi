import React from "react";
import Link from "next/link";
import { Article } from "@/types/articleType";

const h2 = "scroll-mt-24";
const link = "transition-colors hover:text-gold-deep";
const th = "border-b border-line-strong bg-sand px-3 py-2.5 text-left text-[0.8rem] font-semibold uppercase tracking-[0.08em] text-primary";
const td = "border-b border-line px-3 py-3 align-top";

type ArticleInput = Pick<Article, "id" | "title" | "description" | "date" | "image" | "category" | "keywords" | "faqs" | "contentBody">;

/** Fills in the repeated metadata fields of the Article type. */
function makeArticle(input: ArticleInput): Article {
  return {
    ...input,
    publisher: "Najoomi",
    rating: "general",
    audience: "all",
    subject: input.title,
    summary: input.description,
    classification: input.category,
    appleMobileWebAppCapable: "yes",
    appleMobileWebAppTitle: "Najoomi",
    appleMobileWebAppStatusBarStyle: "black-translucent",
    contentLanguage: "en",
    xUaCompatible: "IE=edge",
    dcTitle: input.title,
    dcDescription: input.description,
    dcPublisher: "Najoomi",
    dcLanguage: "en",
    dcSubject: input.title,
  };
}

export const articlesBatchD: Article[] = [
  makeArticle({
    id: "parents-refuse-marriage-in-islam",
    title: "Parents Not Agreeing to Your Marriage in Islam: Your Rights, the Wali and What to Do",
    description:
      "Ghar wale shadi ke liye na mane to kya karein: what Islam says when parents refuse your marriage choice, the wali's role, and how to win them over.",
    date: "2026-12-26",
    image: "/services/marriage-guidance.jpg",
    category: "Marriage, Family, Nikah",
    keywords:
      "parents not agreeing for marriage islam, ghar wale shadi ke liye na mane to kya kare, can parents refuse marriage in islam, can a girl marry without wali in islam, love marriage in islam, can parents force marriage in islam, wali ke bagair nikah, parents ko shadi ke liye kaise manaye",
    faqs: [
      {
        question: "Ghar wale shadi ke liye na mane to kya karein?",
        answer:
          "First find out the real reason for the refusal. Answer it with facts about the person, ask an elder or imam your parents respect to speak for you, let the two families meet, and give it time. Pray Istikhara and keep making dua. Do not go for a secret nikah or cut your family off.",
      },
      {
        question: "Can parents refuse a marriage proposal in Islam?",
        answer:
          "Parents can object, and their objection deserves weight when it is about deen, character or real harm. Caste, skin colour, language or status are not grounds the deen recognises on their own. The Quran also tells guardians not to prevent women from marrying when the couple agree on fair terms (Quran 2:232).",
      },
      {
        question: "Can a girl marry without a wali in Islam?",
        answer:
          "The Maliki, Shafi'i and Hanbali schools say a woman's nikah needs her wali. The Hanafi school says an adult woman's nikah is valid without him if the man is a suitable match, but Hanafi scholars still call it blameworthy and a last resort. Ask a qualified scholar before acting.",
      },
      {
        question: "Can parents force marriage in Islam?",
        answer:
          "No. A woman is not to be married without her permission (Sahih al-Bukhari 5136), and the Prophet ﷺ cancelled a marriage that a father had arranged against his daughter's wishes (Sahih al-Bukhari 5138). A son cannot be forced either.",
      },
      {
        question: "Is love marriage allowed in Islam?",
        answer:
          "Wanting to marry someone you know and like is not a sin, and the Prophet ﷺ said there is nothing like marriage for two who love one another (Sunan Ibn Majah 1847). What Islam forbids is a private relationship outside nikah. The way forward is a proper proposal through the families.",
      },
      {
        question: "Is there a wazifa or dua to make parents agree to a marriage?",
        answer:
          "There is no wazifa in the Quran or Sunnah that forces another person's heart. Make dua yourself, pray Istikhara and do the practical work of convincing them. Stay away from anyone who sells a taweez or a guaranteed amal for this.",
      },
    ],
    contentBody: (
      <>
        <p>
          In Islam a nikah needs the free consent of the two people marrying, so parents cannot force a match on a son or a
          daughter. Their refusal is not automatically final either. It carries real weight when the reason is the
          person&rsquo;s deen, character or a genuine harm, and very little when it is caste, skin colour, language or status.
          For a woman, the schools differ on whether she can marry without her wali. All of them give the same advice first:
          work for your parents&rsquo; agreement, and do not marry in secret.
        </p>

        <h2 className={h2}>Can parents refuse a marriage proposal in Islam?</h2>
        <p>
          They can object, and often they should be heard. Parents have usually seen more marriages succeed and fail than you
          have. But the deen gives them a standard to judge by. The Prophet ﷺ told guardians that when someone whose religion
          and character please them proposes, they should accept (Jami at-Tirmidhi 1084). The Quran says the most honoured
          person in the sight of Allah is the most righteous (Quran 49:13). It also tells guardians not to stop divorced women
          from remarrying their husbands when the two agree on fair terms (Quran 2:232), a verse scholars apply to blocking
          any suitable marriage without good reason.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr>
                <th scope="col" className={th}>Reasons that deserve a hearing</th>
                <th scope="col" className={th}>Reasons with no basis in the deen on their own</th>
              </tr>
            </thead>
            <tbody>
              <tr><td className={td}>He or she does not pray, or sins openly and sees no problem in it</td><td className={td}>Caste or biradari</td></tr>
              <tr><td className={td}>Bad character: a temper, lying, addiction, a history of violence</td><td className={td}>Skin colour or looks</td></tr>
              <tr><td className={td}>No income and no realistic plan to support a home</td><td className={td}>A different language, state or country</td></tr>
              <tr><td className={td}>Something important was hidden, such as an earlier marriage or a debt</td><td className={td}>&ldquo;Log kya kahenge&rdquo;</td></tr>
              <tr><td className={td}>The person is not Muslim (Quran 2:221)</td><td className={td}>That you chose the person and they did not</td></tr>
            </tbody>
          </table>
        </div>
        <p>
          Jurists discuss suitability between spouses under the heading of <em>kafa&rsquo;ah</em>. All of them count deen. They
          differ on how much family background, profession and means should count, and the Hanafi school gives these more
          room than the others do. It is there to protect a woman from a plainly unsuitable match. It was never meant to
          dress up pride as religion.
        </p>

        <h2 className={h2}>Can parents force a marriage?</h2>
        <p>
          No. The Prophet ﷺ said a previously married woman is not to be married until she is consulted and a virgin is not to
          be married until her permission is sought (Sahih al-Bukhari 5136). When Khansa bint Khidam was married off by her
          father against her wishes, he cancelled the marriage (Sahih al-Bukhari 5138), and when a young woman complained of
          the same thing he gave her the choice (Sunan Abi Dawud 2096). A son cannot be forced into a nikah either. If you are
          being threatened, locked in or made to sign, that is a safety matter and no longer a family disagreement. In India
          call 112 or the 181 women&rsquo;s helpline.
        </p>

        <h2 className={h2}>Can a girl marry without a wali? The Hanafi view and the majority view</h2>
        <p>
          This is where the schools differ, and it is better to know both positions than to hear only the one that suits you.
        </p>
        <ul className="list-disc ml-6">
          <li>
            <strong>The Maliki, Shafi&rsquo;i and Hanbali schools</strong> hold that a woman&rsquo;s nikah is contracted through
            her wali, usually her father. They rely on the hadith &ldquo;There is no marriage except with a guardian&rdquo;
            (Sunan Abi Dawud 2085, Jami at-Tirmidhi 1101). In these schools, if a wali keeps refusing a suitable man without a
            valid reason, his right passes to the next male relative and finally to a Muslim judge. The hadith of Aisha on
            this subject adds that the ruler is the guardian of the one who has no guardian (Sunan Abi Dawud 2083).
          </li>
          <li>
            <strong>The Hanafi school</strong>, which most Muslims in India and Pakistan follow, holds that a sane adult woman
            who contracts her own nikah has a valid marriage if the man is a suitable match (<em>kuf&rsquo;</em>). Its scholars
            point to the Quran attributing the marriage to the woman herself (Quran 2:232) and to the hadith that a previously
            married woman has more right over herself than her guardian (Sahih Muslim 1421). If the man is not a suitable
            match, the position Hanafi muftis give fatwa on is that the nikah is not valid.
          </li>
        </ul>
        <p>
          Hanafi scholars add something that is often left out when this ruling is quoted. They describe marrying without the
          wali as blameworthy and against the Sunnah in normal circumstances, and they treat the ruling as a concession for
          hard cases. It is not how a marriage is meant to begin. So whichever school your family follows, the practical
          answer is close to the same: exhaust every decent way of bringing your parents round, and if that fails, take your
          case to a qualified mufti who can hear the details.
        </p>
        <p>
          A man does not need a wali in any school. His parents&rsquo; pleasure still matters a great deal. The Quran places
          kindness to parents right after the worship of Allah and forbids even a word of contempt towards them (Quran 17:23).
        </p>

        <h2 className={h2}>Is love marriage allowed in Islam?</h2>
        <p>
          Liking someone and wanting to marry them is not a sin. The Prophet ﷺ said there is nothing like marriage for two
          people who love one another (Sunan Ibn Majah 1847). What the deen forbids is the private relationship outside nikah:
          meeting alone, physical contact, the secrecy. If that is how things stand, stop now and move to a proper proposal.
          It is right before Allah, and it also removes the strongest argument your parents have. Parents trust a proposal
          that comes through the front door.
        </p>

        <h2 className={h2}>How do you convince your parents?</h2>
        <ol className="list-decimal ml-6">
          <li>
            <strong>Find the real objection.</strong> Ask, then listen without arguing. The first reason given is often not the
            real one. Underneath there is usually a fear: for your safety, for their standing in the family, or of losing you.
          </li>
          <li>
            <strong>Check whether they have a point.</strong> Ask people who know this person well how they behave with their
            own parents, with money and when angry. If something true turns up, better now than after the nikah.
          </li>
          <li>
            <strong>Bring facts.</strong> Their work and income, where you would live, who the family is, and the name of an
            imam, teacher or employer who can vouch for them. A plan calms a worried parent more than a declaration of love.
          </li>
          <li>
            <strong>Choose who speaks for you.</strong> An uncle, a grandmother, an older sibling or the local imam can say
            things your parents will not accept from you. Pick someone they respect, not someone who simply agrees with you.
          </li>
          <li>
            <strong>Let the families meet.</strong> Ask for one proper meeting before any final answer. Many objections are to
            an imagined person and soften once there is a face and a family in the room.
          </li>
          <li>
            <strong>Mind the timing and your tone.</strong> Do not raise it in the middle of a fight, and do not give
            ultimatums. Never threaten to run away or to hurt yourself. If you have spoken harshly, apologise. Then give it
            weeks or months. Pressure hardens people.
          </li>
          <li>
            <strong>Pray Istikhara and keep making dua.</strong> Our guide to{" "}
            <Link href="/resources/istikhara-ka-tarika" className={link}>Istikhara ka tarika</Link> explains the method, and
            there is a <Link href="/resources/duas/dua-for-marriage-and-good-spouse" className={link}>dua for marriage and a
            righteous spouse</Link> you can read daily.
          </li>
        </ol>
        <p>
          If it is the other family that is refusing, the same steps apply from their side, and the person you want to marry
          has to lead them. You cannot persuade someone else&rsquo;s parents for them. What you can do is make it easy: be
          open to meeting, answer their questions honestly and avoid anything that confirms their fears.
        </p>

        <h2 className={h2}>Istikhara felt positive, but someone says your stars or names do not match</h2>
        <p>
          Istikhara is what the Prophet ﷺ taught for every decision (Sahih al-Bukhari 6382). Matching stars, birth charts or
          name numbers is not a condition of nikah in any school, and going to a fortune-teller to ask about the unseen is
          forbidden (Sahih Muslim 2230). Only Allah knows how a marriage will turn out (Quran 27:65). So a
          &ldquo;mismatch&rdquo; of this kind is not a valid reason to turn down a person of good deen and character.
        </p>
        <p>
          Be honest about Istikhara as well. A good feeling or a pleasant dream afterwards is not a verdict that cancels real
          concerns. In Istikhara you ask Allah to make the matter easy if it is good for you and to turn it away if it is not,
          so watch how things actually unfold. We have written more on this in{" "}
          <Link href="/resources/nikah-compatibility-ilm-e-adad" className={link}>
            what name numbers can and cannot tell you about a marriage
          </Link>
          .
        </p>

        <h2 className={h2}>What should you not do?</h2>
        <ul className="list-disc ml-6">
          <li>
            <strong>A secret nikah or running away.</strong> In three schools a woman&rsquo;s nikah without her wali is not
            valid at all, and in the Hanafi school its validity depends on the match being suitable. The Prophet ﷺ said that
            what separates the lawful from the unlawful is the duff and the voice, meaning that a wedding is announced
            (Jami at-Tirmidhi 1088). There is a practical cost too. If the marriage goes wrong, a woman who left
            home this way has nowhere to turn.
          </li>
          <li>
            <strong>Paying an amil for a wazifa or taweez to &ldquo;make them agree&rdquo;.</strong> Nothing in the Quran or
            Sunnah forces another person&rsquo;s heart. Anyone who asks for your mother&rsquo;s name, a photograph and a fee is
            selling you hope. Ask Allah yourself.
          </li>
          <li>
            <strong>Lying, emotional blackmail or cutting your parents off.</strong> These win an argument and lose the
            relationship you will need for the rest of your life.
          </li>
        </ul>

        <h2 className={h2}>What if they still say no?</h2>
        <p>
          Then you have a hard choice, and it helps to name the options plainly. You can wait and keep trying; many parents
          come round in a year who would not in a month. You can accept their decision, especially if their reasons hold up,
          trusting that you may dislike something that is good for you (Quran 2:216). Or, if the refusal is clearly unjust and
          has gone on a long time, you can put the whole case before a local mufti or a darul qaza, who can hear both sides
          and tell you where you stand in your school. Do not issue yourself a fatwa from a search result, including this
          page.
        </p>

        <h2 className={h2}>When a counselor or mediator helps</h2>
        <p>
          When every conversation at home ends in shouting or silence, a neutral person can help. Najoomi&rsquo;s{" "}
          <Link href="/services/marriage-and-relationship-guidance" className={link}>marriage and relationship guidance</Link>{" "}
          can help you prepare what to say and how to answer your parents&rsquo; concerns, and a session with one of our{" "}
          <Link href="/practitioners/therapists" className={link}>counselors</Link> is useful if the stress is affecting your
          sleep, work or mood. If you want help with the prayer itself, see{" "}
          <Link href="/services/istikhara-guidance" className={link}>Istikhara guidance</Link>. Nobody can promise that your
          parents will agree. What good guidance can do is help you ask well and live with the answer.
        </p>
      </>
    ),
  }),

  makeArticle({
    id: "husband-wife-problems-in-islam",
    title: "Husband and Wife Problems in Islam: Anger, In-Laws and Saving a Marriage",
    description:
      "Husband wife problem solution in Islam: what the Quran says about anger, in-laws, a distant spouse and reconciliation, and when to get help or stay safe.",
    date: "2026-12-26",
    image: "/services/islamic-councelling.jpg",
    category: "Marriage, Family, Islamic Counseling",
    keywords:
      "husband wife problem solution in islam, husband and wife problems in islam, miya biwi me jhagda, shohar ka gussa kaise kam kare, how to resolve conflict between husband and wife in islam, talaq se bachne ki dua, husband wife relationship in islam, rights of husband and wife in islam",
    faqs: [
      {
        question: "Miya biwi me jhagda khatam karne ke liye kya karein?",
        answer:
          "Start with the way you argue: stop when either of you is angry, come back to it later, and keep to one issue. Talk in private and keep relatives out of small matters. If that fails, the Quran says to bring in one fair person from each family (Quran 4:35). A counselor can help too.",
      },
      {
        question: "Shohar ka gussa kaise kam karein? What does Islam say about a husband's anger?",
        answer:
          "The Prophet ﷺ advised a man repeatedly, \"Do not become angry\" (Sahih al-Bukhari 6116), and taught the angry person to seek refuge in Allah and to sit or lie down. Anger is the angry person's own work to do. If it comes with hitting, threats or broken things, treat it as a safety issue.",
      },
      {
        question: "Does a wife have to live with or serve her in-laws in Islam?",
        answer:
          "Hanafi scholars say a wife is entitled to private living space of her own, according to the husband's means, and that serving his parents is a kindness from her, not a duty he can force. The husband's own duty to care for his parents remains.",
      },
      {
        question: "Does Quran 4:34 allow a husband to hit his wife?",
        answer:
          "It does not permit beating, injury or hitting in anger. The verse deals with a serious breach in steps, scholars restricted the last step until it was little more than a gesture, and many said it is better left. The Prophet ﷺ never struck a woman (Sahih Muslim 2328).",
      },
      {
        question: "Is there a wazifa to bring a husband back or stop a divorce?",
        answer:
          "No wazifa in the Quran or Sunnah controls another person's heart. Make dua, and take the steps the Quran gives: honest talk, a fair settlement and family arbitrators. Be wary of amils who promise to bring a spouse back for a fee.",
      },
      {
        question: "When is divorce the right step in Islam?",
        answer:
          "Divorce is permitted when a marriage cannot be kept within the limits of Allah, after real attempts to mend it. The Quran asks for either keeping the marriage honourably or parting with kindness (Quran 2:229). Speak to a mufti before any talaq is pronounced, and never pronounce it in anger.",
      },
    ],
    contentBody: (
      <>
        <p>
          Most marriages that are in trouble can be helped, and the Quran gives an order for trying. Look first at how the
          two of you speak and behave at home. Then talk it through in private and agree terms you can both live with. If
          that fails, bring in one fair person from each family (Quran 4:35). If it truly cannot be mended, part decently.
          Patience runs through all of this, but patience does not mean putting up with being hit, threatened or humiliated.
        </p>

        <h2 className={h2}>What does the Quran say marriage is for?</h2>
        <p>
          Allah describes spouses as created so that you may find tranquility in one another, with affection and mercy placed
          between you (Quran 30:21). Husband and wife are called garments for each other (Quran 2:187): close, covering and
          protecting. Husbands are told to live with their wives in kindness even when they dislike something in them, because
          Allah may have placed much good in it (Quran 4:19). A marriage is under strain when that calm has gone out of the
          home, and the work is to bring it back.
        </p>

        <h2 className={h2}>What are the rights of a husband and wife over each other?</h2>
        <p>
          Many fights are really about rights that one side feels are being ignored. The Quran&rsquo;s summary is that wives
          are owed the like of what they owe, according to what is fair (Quran 2:228).
        </p>
        <ul className="list-disc ml-6">
          <li>
            <strong>What a wife is owed.</strong> Her mahr (Quran 4:4); food, clothing and housing in keeping with her
            husband&rsquo;s means; and decent treatment. When a man asked what a wife&rsquo;s right is, the Prophet ﷺ said: feed
            her when you eat, clothe her when you clothe yourself, do not strike her face, and do not insult her (Sunan Abi
            Dawud 2142). When Hind complained that her husband gave too little, the Prophet ﷺ allowed her to take what
            reasonably sufficed her and her children (Sahih al-Bukhari 5364).
          </li>
          <li>
            <strong>What a husband is owed.</strong> Loyalty, the guarding of his home and trust in his absence (Quran 4:34),
            and that his wife does not bring into the house people he objects to (Jami at-Tirmidhi 1163).
          </li>
          <li>
            <strong>What both are owed.</strong> Faithfulness, privacy, kindness and a fair hearing. The Prophet ﷺ said the
            best of you are those who are best to their wives (Jami at-Tirmidhi 3895).
          </li>
        </ul>

        <h2 className={h2}>What to do about constant anger at home</h2>
        <p>
          A man asked the Prophet ﷺ for advice and was told, &ldquo;Do not become angry,&rdquo; and the answer was the same
          each time he asked again (Sahih al-Bukhari 6116). The strong person, he said, is the one who controls himself when
          angry (Sahih al-Bukhari 6114). He taught the angry person to seek refuge in Allah from Shaytan (Sahih al-Bukhari
          6115) and to sit down if standing, and lie down if the anger does not pass (Sunan Abi Dawud 4782). The point of all
          of it is to stop before you speak.
        </p>
        <ul className="list-disc ml-6">
          <li>Agree on a signal that means &ldquo;not now&rdquo;. Whoever uses it must bring the subject back within a day.</li>
          <li>Keep to one issue. Old grievances and each other&rsquo;s families stay out of it.</li>
          <li>Do not argue by text message, late at night or in front of the children.</li>
          <li>
            Say what you need (&ldquo;I need you to tell me before you lend money&rdquo;) and leave out &ldquo;you always&rdquo;
            and &ldquo;you never&rdquo;.
          </li>
        </ul>
        <p>
          Anger is the angry person&rsquo;s own work. A wife cannot cook or please her way out of a husband&rsquo;s temper, and
          a husband cannot do it for his wife. Rage that is new or out of proportion often has something behind it, such as
          debt, poor sleep, depression or an addiction, and a doctor or counselor should look at that.
        </p>

        <h2 className={h2}>When in-laws become the problem</h2>
        <p>
          In a joint family, a marriage has to make room for other people&rsquo;s opinions every day. It helps to know what
          the fiqh says. Hanafi scholars hold that a wife is entitled to living space of her own, at the least a room that is
          hers and that others do not enter freely, according to what her husband can afford. They also say that cooking for
          and serving his parents is a kindness from her and not a duty he can force on her. Many wives do it gladly, and
          should be thanked for it.
        </p>
        <p>
          None of this cancels a son&rsquo;s duty to his parents, which the Quran sets beside the worship of Allah (Quran
          17:23). His task is to be fair to both sides. In practice, each of you deals with your own parents. He speaks to his
          mother and she speaks to hers. Neither of you carries complaints from one camp to the other. If a relative keeps
          stirring things up, see less of them for a while, but do not cut them off.
        </p>

        <h2 className={h2}>When a spouse pulls away, or there is an affair</h2>
        <p>
          The Quran speaks directly to a wife who fears coldness or desertion from her husband: there is no blame on the
          couple if they work out a settlement, and settlement is best (Quran 4:128). So ask plainly what has changed. It may
          be work, money, illness or shame about something. It may be another person.
        </p>
        <p>
          An affair is a grave sin and a betrayal, and it is not caused by the faithful spouse&rsquo;s cooking, looks or
          weight. If the marriage is to continue, the one who strayed has to end all contact, repent, answer questions
          honestly and accept that trust will take a long time to return. The one who was betrayed is not obliged to stay, and
          is not weak for staying. Avoid confronting the third person, involving the whole family at once, or checking a phone
          every night; the Quran forbids spying and suspicion as a habit (Quran 49:12). Couples usually need a counselor to
          get through this.
        </p>

        <h2 className={h2}>What steps does the Quran give before divorce?</h2>
        <p>
          Verse 4:34 is often quoted in anger and seldom read whole. It concerns a wife&rsquo;s <em>nushuz</em>, which scholars
          explain as a serious, persistent breach of the marriage. A disagreement or a raised voice is not nushuz. The verse
          sets out steps in order: sincere advice, then separate beds, then a third step that the scholars restricted very
          tightly. It must not hurt or leave a mark, it must never touch the face, and early authorities described it as
          little more than a gesture. In the Farewell Sermon the Prophet ﷺ himself limited it to what is not severe (Sahih
          Muslim 1218), and many scholars held that it is better not used at all. He never struck a woman or a servant (Sahih
          Muslim 2328). When women came to his family complaining that their husbands beat them, he said those men are not
          the best among you (Sunan Abi Dawud 2146).
        </p>
        <p>
          The next verse gives the step for when things have gone beyond the couple: appoint an arbiter from his family and
          one from hers, and if they want to set things right, Allah will bring them together (Quran 4:35). Choose people who
          are fair and can keep a confidence. The relative who is loudest is rarely the right choice. A husband&rsquo;s own
          nushuz is addressed too, in verse 4:128.
        </p>

        <h2 className={h2}>Sabr does not mean accepting abuse</h2>
        <p>
          Nothing in the Quran permits hitting in anger, injuring, threatening, locking someone in, withholding food or money
          as punishment, or constant humiliation. That is oppression and a sin, and in India it is also against the law. If
          you are afraid of your spouse, the first question is your safety and your children&rsquo;s. Whether the marriage can
          be saved comes after that.
        </p>
        <ul className="list-disc ml-6">
          <li>Tell someone you trust in your own family what is happening. Abuse survives on secrecy.</li>
          <li>
            In India, call 112 in an emergency or the 181 women&rsquo;s helpline, which runs in most states. In Pakistan, the
            Ministry of Human Rights helpline 1099 gives free legal advice.
          </li>
          <li>
            Leaving to be safe is not disobedience and it is not the end of your deen. A wife can also seek <em>khula</em>, as
            the wife of Thabit ibn Qays did in the time of the Prophet ﷺ (Sahih al-Bukhari 5273).
          </li>
        </ul>

        <h2 className={h2}>Why &ldquo;husband wapas&rdquo; wazifas and blaming jadu rarely help</h2>
        <p>
          When a marriage is failing, it is tempting to believe that someone has done something to it. The Quran does say that
          magic exists and that people have used it to separate husband and wife, though it harms no one except by
          Allah&rsquo;s leave (Quran 2:102). But most marriages break down for reasons that can be seen: money, temper,
          neglect, interference, another person. An amil who names your sister-in-law as the culprit, or sells a wazifa to
          &ldquo;bring him back&rdquo;, leaves those reasons untouched and often turns relatives against each other. No amal
          controls another person&rsquo;s heart.
        </p>
        <p>
          Make dua yourself; we have a{" "}
          <Link href="/resources/duas/dua-for-husband-and-wife" className={link}>dua for harmony between husband and wife</Link>{" "}
          with its source. If you do think something unseen is involved, read{" "}
          <Link href="/resources/jadu-jinn-or-illness" className={link}>how to tell jadu, jinn and illness apart</Link> before
          you pay anyone.
        </p>

        <h2 className={h2}>If the marriage cannot be saved</h2>
        <p>
          Divorce is permitted. The Quran asks for one of two things: keep the marriage in an honourable way or release it
          with kindness (Quran 2:229), and it promises that if the two do part, Allah will provide for each of them from His
          abundance (Quran 4:130). Do not pronounce talaq in anger, and do not pronounce three at once. Speak to a mufti
          before a single word is said, because the rulings on how and when it is given matter a great deal. For custody and
          maintenance, speak to a lawyer as well.
        </p>

        <h2 className={h2}>When counseling helps</h2>
        <p>
          See a counselor when the same fight keeps repeating, when you have stopped talking, after an affair, or when one of
          you is thinking about leaving. Going alone still helps if your spouse refuses. Najoomi&rsquo;s{" "}
          <Link href="/services/islamic-counseling" className={link}>Islamic counseling</Link> and{" "}
          <Link href="/services/marriage-and-relationship-guidance" className={link}>marriage and relationship guidance</Link>{" "}
          are private, and our <Link href="/practitioners/therapists" className={link}>therapists</Link> work with couples and
          individuals. A counselor cannot promise that a marriage will survive. They can help you both hear each other and
          decide with a clear head.
        </p>
      </>
    ),
  }),

  makeArticle({
    id: "muslim-baby-girl-names",
    title: "Muslim Baby Girl Names with Meanings, and How to Choose a Name in Islam",
    description:
      "Muslim baby girl names with meanings from the Quran, the Prophet's family and Arabic, plus what the Sunnah says about when and how to name your daughter.",
    date: "2026-12-26",
    image: "/services/baby-naming.jpg",
    category: "Baby Names, Parenting, Sunnah",
    keywords:
      "muslim baby girl names, muslim baby girl names with meaning, muslim baby girl names from quran, quranic names for girls, ladkiyon ke islamic naam, baby girl name islamic with meaning, how to name a baby girl in islam, date of birth ke hisab se naam, naam ka asar in islam",
    faqs: [
      {
        question: "When should a Muslim baby girl be named?",
        answer:
          "Either on the day she is born or on the seventh day, when the aqiqah is done. Both are reported from the Prophet ﷺ (Sahih Muslim 2315, Sunan Abi Dawud 2838). If you already have a name, there is no need to wait.",
      },
      {
        question: "Does a Muslim girl's name have to be from the Quran?",
        answer:
          "No. The Sunnah asks for a name with a good meaning. Maryam is the only woman mentioned by name in the Quran, and most of the women Companions had names that do not appear in it.",
      },
      {
        question: "Kya naam date of birth ya adad ke hisab se rakhna zaroori hai?",
        answer:
          "Nahi. Nothing in the Quran or Sunnah links a child's name to her date of birth, star or name number. Choose by meaning. Some families work out the adad of a name by custom, but it is not a requirement and a number should never be the reason to drop a good name.",
      },
      {
        question: "Which names should Muslims avoid for a girl?",
        answer:
          "Avoid names with bad or ugly meanings, names that belong to Allah alone, names tied to the worship of another religion, and boastful titles. The Prophet ﷺ changed a girl's name that meant \"disobedient\" to Jamilah (Sahih Muslim 2139).",
      },
      {
        question: "Can a name be changed later if its meaning is bad?",
        answer:
          "Yes. The Prophet ﷺ used to change names with bad meanings (Jami at-Tirmidhi 2839). A name with a good or neutral meaning does not need changing because someone calls it heavy or unlucky.",
      },
      {
        question: "Is aqiqah done for a baby girl?",
        answer:
          "Yes. One sheep or goat is sacrificed for a girl (Jami at-Tirmidhi 1513), and the seventh day is the day mentioned in the hadith (Sunan Abi Dawud 2838). If it cannot be done then, it can be done later.",
      },
    ],
    contentBody: (
      <>
        <p>
          A Muslim baby girl&rsquo;s name needs one thing: a good meaning. It does not have to come from the Quran, and it
          does not have to match her date of birth or a number. You can name her on the day she is born or on the seventh day.
          Below is what the Sunnah says about naming, followed by names whose meanings we have checked, in three groups.
        </p>

        <h2 className={h2}>What does the Sunnah say about naming a child?</h2>
        <p>
          The Prophet ﷺ cared about what names meant. Aisha (may Allah be pleased with her) said he used to change names with
          bad meanings (Jami at-Tirmidhi 2839). A daughter of Umar was called by a word meaning &ldquo;disobedient&rdquo;, and
          he named her Jamilah, beautiful (Sahih Muslim 2139). He told a man named Hazn, which means rough ground, that he was
          Sahl, easy (Sahih al-Bukhari 6190).
        </p>
        <p>
          The Quran shows a mother doing it. When the wife of Imran gave birth she said, &ldquo;I have named her Maryam,&rdquo;
          and in the same breath asked Allah to protect her daughter and her descendants (Quran 3:36). She gave the name and
          made a dua with it, and parents today can do the same.
        </p>

        <h2 className={h2}>When should you name your baby girl?</h2>
        <p>
          Both the first day and the seventh are reported. The Prophet ﷺ said of his own son, &ldquo;A child was born to me
          tonight and I named him after my father Ibrahim&rdquo; (Sahih Muslim 2315), and he named the newborn son of Abu Musa
          on the day he was brought to him (Sahih al-Bukhari 5467). He also said that a child&rsquo;s aqiqah is offered on the
          seventh day, the head is shaved and the child is named (Sunan Abi Dawud 2838). Scholars take both together: name her
          straight away if you have decided, and by the seventh day if you have not.
        </p>
        <p>
          The aqiqah for a girl is one sheep or goat (Jami at-Tirmidhi 1513). If it has to be delayed, give her the name
          anyway.
        </p>

        <h2 className={h2}>Does the name have to be from the Quran?</h2>
        <p>
          No. Only one woman is mentioned by name in the Quran, and that is Maryam. Khadijah, Aisha, Fatimah and almost every
          woman Companion had a name that does not appear in it. What makes a name suitable is its meaning.
        </p>
        <p>
          It works the other way too. A word is not a good name just because it occurs in the Quran, which also mentions
          fire, enemies and punishment. Many websites label every name &ldquo;Quranic&rdquo;. Before you settle on one, look
          at how it is written in Arabic or Urdu and ask someone who reads Arabic what that word means. Names from Persian,
          Urdu, Turkish or any other language are fine too, as long as the meaning is good and the name is not tied to the
          worship of another religion.
        </p>

        <h2 className={h2}>Which names should be avoided?</h2>
        <ul className="list-disc ml-6">
          <li><strong>Names with bad or ugly meanings.</strong> These are the names the Prophet ﷺ changed.</li>
          <li>
            <strong>Names that belong to Allah alone, and boastful titles.</strong> He said the worst name in the sight of Allah
            is that of a man who calls himself king of kings (Sahih al-Bukhari 6205).
          </li>
          <li><strong>Names tied to the worship of another religion.</strong></li>
          <li>
            <strong>Names that claim piety outright.</strong> A woman called Barrah, &ldquo;the pious one&rdquo;, was renamed
            Zaynab, and the Prophet&rsquo;s wife Juwayriyah had also been called Barrah before he changed it (Sahih al-Bukhari
            6192, Sahih Muslim 2140).
            Scholars differ on how far this caution extends. Many common names with meanings like &ldquo;pure&rdquo; or
            &ldquo;righteous&rdquo; are accepted as a hope for the child, not a claim. If you are unsure, ask a scholar.
          </li>
        </ul>
        <p>
          Roman spelling can hide two different words. Asiyah, the believing wife of Pharaoh, and the word for
          &ldquo;disobedient&rdquo; that the Prophet ﷺ changed look almost the same in English letters and are different words
          in Arabic. Always check the Arabic spelling.
        </p>

        <h2 className={h2}>Do the date of birth or name numbers (adad) decide the name?</h2>
        <p>
          No. Nothing in the Quran or the Sunnah ties a child&rsquo;s name to her date or day of birth, a star, or the number
          value of the letters. The measure the Prophet ﷺ used was meaning. Going to an astrologer or fortune-teller to ask
          about a child&rsquo;s future is forbidden (Sahih Muslim 2230), and only Allah knows the unseen (Quran 27:65).
        </p>
        <p>
          Working out the adad of a name is a South Asian custom, explained in our article on{" "}
          <Link href="/resources/what-is-adad-in-islam-abjad-786" className={link}>what adad is</Link>. If your family follows
          it, keep it in its place. Meaning comes first, and a number is never a reason to give up a good name. The same goes
          for the idea that a name is &ldquo;heavy&rdquo; (<em>naam bhari hona</em>) and is making a child ill or stubborn. A
          sick child needs a doctor. A name with a good meaning has done its job.
        </p>

        <h2 className={h2}>Names of women honoured in the Quran, the Prophet&rsquo;s family and the Companions</h2>
        <p>
          The Prophet ﷺ named his son Ibrahim after the prophet Ibrahim (Sahih Muslim 2315). The names in this group are
          chosen in the same way, for the woman who carried them.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr>
                <th scope="col" className={th}>Name</th>
                <th scope="col" className={th}>Who she was</th>
              </tr>
            </thead>
            <tbody>
              <tr><td className={td}>Maryam</td><td className={td}>Mother of Prophet Isa (peace be upon him); the only woman named in the Quran, and a surah carries her name</td></tr>
              <tr><td className={td}>Asiyah</td><td className={td}>Wife of Pharaoh, whose dua is recorded in the Quran (66:11) and whom the Prophet ﷺ praised (Sahih al-Bukhari 3411)</td></tr>
              <tr><td className={td}>Hajar</td><td className={td}>Mother of Prophet Ismail (peace be upon him)</td></tr>
              <tr><td className={td}>Sarah</td><td className={td}>Wife of Prophet Ibrahim (peace be upon him)</td></tr>
              <tr><td className={td}>Aminah</td><td className={td}>Mother of the Prophet ﷺ</td></tr>
              <tr><td className={td}>Halimah</td><td className={td}>The Prophet&rsquo;s foster mother, who nursed him as a baby</td></tr>
              <tr><td className={td}>Khadijah</td><td className={td}>His first wife and the first person to believe in him</td></tr>
              <tr><td className={td}>Aisha</td><td className={td}>His wife, daughter of Abu Bakr, and one of the great teachers of hadith</td></tr>
              <tr><td className={td}>Hafsah</td><td className={td}>His wife, daughter of Umar ibn al-Khattab</td></tr>
              <tr><td className={td}>Safiyyah, Maymunah, Juwayriyah</td><td className={td}>Wives of the Prophet ﷺ, Mothers of the Believers</td></tr>
              <tr><td className={td}>Fatimah, Zaynab, Ruqayyah</td><td className={td}>Daughters of the Prophet ﷺ</td></tr>
              <tr><td className={td}>Asma</td><td className={td}>Daughter of Abu Bakr and elder sister of Aisha</td></tr>
              <tr><td className={td}>Sumayyah</td><td className={td}>One of the earliest Muslims, remembered as the first martyr of Islam</td></tr>
            </tbody>
          </table>
        </div>
        <p>
          Some of these also have plain Arabic meanings: Aminah is safe and trustworthy, Halimah forbearing, Safiyyah pure,
          and Maymunah blessed.
        </p>

        <h2 className={h2}>Girl names taken from words in the Quran</h2>
        <p>
          These are Arabic words that appear in the Quran and are used as names. They are not names of people in the Quran.
          The verse is given so you can look the word up.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr>
                <th scope="col" className={th}>Name</th>
                <th scope="col" className={th}>Meaning</th>
                <th scope="col" className={th}>Verse</th>
              </tr>
            </thead>
            <tbody>
              <tr><td className={td}>Noor</td><td className={td}>Light</td><td className={td}>24:35</td></tr>
              <tr><td className={td}>Huda</td><td className={td}>Guidance</td><td className={td}>2:2</td></tr>
              <tr><td className={td}>Iman</td><td className={td}>Faith</td><td className={td}>49:7</td></tr>
              <tr><td className={td}>Sakinah</td><td className={td}>Tranquility</td><td className={td}>48:4</td></tr>
              <tr><td className={td}>Rahmah</td><td className={td}>Mercy</td><td className={td}>30:21</td></tr>
              <tr><td className={td}>Bushra</td><td className={td}>Good news</td><td className={td}>10:64</td></tr>
              <tr><td className={td}>Yusra</td><td className={td}>Ease</td><td className={td}>92:7</td></tr>
              <tr><td className={td}>Hanan</td><td className={td}>Affection, tenderness</td><td className={td}>19:13</td></tr>
              <tr><td className={td}>Aliyah (Aaliyah)</td><td className={td}>Lofty, elevated</td><td className={td}>69:22</td></tr>
              <tr><td className={td}>Husna</td><td className={td}>Most beautiful, best</td><td className={td}>7:180</td></tr>
              <tr><td className={td}>Tayyibah</td><td className={td}>Good, pure</td><td className={td}>14:24</td></tr>
              <tr><td className={td}>Mubarakah</td><td className={td}>Blessed</td><td className={td}>24:35</td></tr>
              <tr><td className={td}>Radiyah (Razia)</td><td className={td}>Well pleased, content</td><td className={td}>89:28</td></tr>
              <tr><td className={td}>Tuba</td><td className={td}>Blessedness, a good state</td><td className={td}>13:29</td></tr>
              <tr><td className={td}>Kawthar (Kausar)</td><td className={td}>Abundant good; also a river in Paradise given to the Prophet ﷺ (Sahih al-Bukhari 6581)</td><td className={td}>108:1</td></tr>
              <tr><td className={td}>Tasneem</td><td className={td}>A spring in Paradise</td><td className={td}>83:27</td></tr>
              <tr><td className={td}>Salsabil</td><td className={td}>A spring in Paradise</td><td className={td}>76:18</td></tr>
              <tr><td className={td}>Firdaus</td><td className={td}>The gardens of Paradise</td><td className={td}>18:107</td></tr>
              <tr><td className={td}>Afnan</td><td className={td}>Branches (of the trees of Paradise)</td><td className={td}>55:48</td></tr>
              <tr><td className={td}>Sidrah</td><td className={td}>The lote tree</td><td className={td}>53:14</td></tr>
              <tr><td className={td}>Marwah, Safa</td><td className={td}>The two hills at Makkah, among the symbols of Allah</td><td className={td}>2:158</td></tr>
              <tr><td className={td}>Aqsa</td><td className={td}>Farthest; from al-Masjid al-Aqsa</td><td className={td}>17:1</td></tr>
              <tr><td className={td}>Marjan</td><td className={td}>Coral</td><td className={td}>55:22</td></tr>
              <tr><td className={td}>Rayhanah</td><td className={td}>A fragrant plant (from rayhan)</td><td className={td}>55:12</td></tr>
            </tbody>
          </table>
        </div>

        <h2 className={h2}>Arabic girl names with good meanings</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr>
                <th scope="col" className={th}>Name</th>
                <th scope="col" className={th}>Meaning</th>
                <th scope="col" className={th}>Name</th>
                <th scope="col" className={th}>Meaning</th>
              </tr>
            </thead>
            <tbody>
              <tr><td className={td}>Amal</td><td className={td}>Hope</td><td className={td}>Karimah</td><td className={td}>Noble, generous</td></tr>
              <tr><td className={td}>Raja</td><td className={td}>Hope</td><td className={td}>Latifah</td><td className={td}>Gentle, kind</td></tr>
              <tr><td className={td}>Basma</td><td className={td}>A smile</td><td className={td}>Tahirah</td><td className={td}>Pure</td></tr>
              <tr><td className={td}>Farah</td><td className={td}>Joy</td><td className={td}>Jamilah</td><td className={td}>Beautiful</td></tr>
              <tr><td className={td}>Saidah (Saeeda)</td><td className={td}>Happy, fortunate</td><td className={td}>Salihah</td><td className={td}>Righteous</td></tr>
              <tr><td className={td}>Habibah</td><td className={td}>Beloved</td><td className={td}>Sabirah</td><td className={td}>Patient</td></tr>
              <tr><td className={td}>Inaya</td><td className={td}>Care, attention</td><td className={td}>Shakirah</td><td className={td}>Thankful</td></tr>
              <tr><td className={td}>Hiba</td><td className={td}>A gift</td><td className={td}>Mahirah</td><td className={td}>Skilled</td></tr>
              <tr><td className={td}>Dua</td><td className={td}>Supplication</td><td className={td}>Amirah</td><td className={td}>Princess</td></tr>
              <tr><td className={td}>Shifa</td><td className={td}>Healing</td><td className={td}>Najmah</td><td className={td}>Star</td></tr>
              <tr><td className={td}>Wafa</td><td className={td}>Loyalty, faithfulness</td><td className={td}>Wardah</td><td className={td}>Rose</td></tr>
              <tr><td className={td}>Najat</td><td className={td}>Salvation</td><td className={td}>Yasmin</td><td className={td}>Jasmine</td></tr>
              <tr><td className={td}>Hayat</td><td className={td}>Life</td><td className={td}>Jawharah</td><td className={td}>Jewel</td></tr>
              <tr><td className={td}>Barakah</td><td className={td}>Blessing</td><td className={td}>Durrah</td><td className={td}>Pearl</td></tr>
              <tr><td className={td}>Nida</td><td className={td}>A call</td><td className={td}>Amina</td><td className={td}>Trustworthy</td></tr>
            </tbody>
          </table>
        </div>
        <p>
          We have left out many popular names whose meanings we could not confirm in a dictionary. That does not make them
          wrong; it means you should check them yourself before deciding.
        </p>

        <h2 className={h2}>How to settle on one name</h2>
        <ul className="list-disc ml-6">
          <li>Shortlist three or four, and write each one in Arabic or Urdu so the meaning is certain.</li>
          <li>Say it aloud with the family name, and think about how it will be shortened at school.</li>
          <li>Fix one English spelling early and use it on the birth certificate and every document after.</li>
          <li>Both parents should agree. Grandparents can be asked for a second name if feelings run high.</li>
          <li>
            When you name her, make dua for her as Maryam&rsquo;s mother did. Our page on the{" "}
            <Link href="/resources/duas/dua-for-children" className={link}>dua for children</Link> has wordings from the Quran.
          </li>
        </ul>

        <h2 className={h2}>If you would like help choosing</h2>
        <p>
          Najoomi&rsquo;s <Link href="/services/baby-naming" className={link}>baby naming service</Link> can suggest names
          with their Arabic spelling and meaning, and look at the adad of a name if that is your family&rsquo;s custom. A name
          is a good beginning and a dua for your daughter. It cannot promise how her life will go. That rests with Allah, and
          with how she is raised.
        </p>
      </>
    ),
  }),
];
