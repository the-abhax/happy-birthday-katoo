const text = `
happy birthday my love of my life...
thank you for coming into my life and spreading happiness all over my life...
words can't describe how much I am even obsessed with u baby orupadduu ennyiku ninney ishtam ahnuu

thank u for never giving upon me during my toughest times and always making me smile and laugh and encouraging me
thank u for always pushing myself to be a better person and work more and more for our future

I love u so much my wifeyyyyy...💋💋💋😘😘😘😘
our life has been a rollercoaster ups and downs but we always "we fight we stay we gulu gulu"

when I am emotionally burnt out u were there to make me laugh when u were even down u took care of me
I am the most grateful to every have u

I want u all my myself that's how much possessive I am about u katooo
thank u for staying beside me as my wife my lover my gf my bestie and my everything

in this special day I don't want to remember of what u gone through your whole life and family issues
but I won't leave by your side and make u feel safe and laugh, by seeing your laugh my all worries vanish

thank u for existing my katoo thank u my love for everything
I will always be with u and make u happy and marry you 💋😘😘😘😘💋💋💋😘😘

u r the most important person in my life katoo...
happy birthday loveeeeeee 🎂🍰🎂

I love you infinitely the most 💋😘😘😘
`;

let i = 0;

function startMagic() {
  document.getElementById("magicBtn").style.display = "none";
  document.getElementById("photos").classList.add("shrink");

  const box = document.getElementById("letterBox");
  box.style.display = "block";

  typeWriter();
  for (let j = 0; j < 20; j++) createFlower();
}

function typeWriter() {
  const letter = document.getElementById("letter");
  const box = document.getElementById("letterBox");

  if (i < text.length) {
    letter.innerHTML += text.charAt(i++);
    box.scrollTop = box.scrollHeight;
    setTimeout(typeWriter, 35);
  }
}

function createFlower() {
  const flower = document.createElement("div");
  flower.classList.add("flower");

  const emojis = ["🌸","🌷","🌹","💐","🌼"];
  flower.innerText = emojis[Math.floor(Math.random() * emojis.length)];

  flower.style.left = Math.random() * 100 + "vw";
  flower.style.animationDuration = Math.random() * 3 + 4 + "s";

  document.body.appendChild(flower);
  setTimeout(() => flower.remove(), 7000);
}
