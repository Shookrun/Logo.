import Button from "../shared/Button";

const HeroSection = () => {
  return (
    <div className="flex items-center relative -z-10 w-full justify-center mt-10">
      <div className="flex flex-col gap-10 items-start w-[50%]">
        <h2 className="text-2xl font-bold">Lorem ipsum dolor sit amet.</h2>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Quo culpa
          obcaecati nobis cumque adipisci perspiciatis accusantium veniam
          voluptatibus deserunt natus, ipsa cum provident tempora saepe
          perferendis, fuga enim itaque? At.
        </p>
        <Button className={"bg-amber-500"} text={"Shop Now !"} />
      </div>

      <div className="w-[50%] flex justify-end">
        <img
          src="https://static.ticimax.cloud/56971/uploads/urunresimleri/buyuk/siyah-cikarilabilir-sal-yaka-yelekli-l-342ff0.jpg"
          alt=""
          className="rounded-4xl w-100"
        />
      </div>
    </div>
  );
};

export default HeroSection;
