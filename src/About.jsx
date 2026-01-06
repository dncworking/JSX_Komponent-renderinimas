import ErikPhoto from "./assets/erik-photo.jpg";
function About() {
  return (
    <>
      <main className="pl-[100px] pt-[15px]">
        <p>
          Prerequisite to get started <i>react.js</i>
        </p>
        <p className="uppercase">html</p>
        <p className="uppercase">css</p>
        <p>JavaScript</p>
        <p>3 + 2 = 5</p>
        <p>
          I am Asabeneh Yetayeh. I am 200 years old i love React and thank you
          for joining 30 Days Of React challange.
        </p>
        <img
          className="my-[10px] h-[150px] w-[150px] rounded-full"
          src={ErikPhoto}
          alt="erik avatar image"
        />
        <h3>Asabeneh Yetayeh</h3>
      </main>
    </>
  );
}
export default About;
