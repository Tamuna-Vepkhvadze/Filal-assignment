
interface missioncardType {
    title:string,
    description:string
}
const Mission = () => {

    const cards:missioncardType[] = [
        {title:"🎯 მისია", description:"ვქმნით პლატფორმას, სადაც ფოტოგრაფები შეუძლიათ გააზიარონ თავიანთი შემოქმედება და შთაგონება"},
        {title:"👁️ ხედვა", description:"გავხდეთ მსოფლიოში აღიარებული პლატფორმა ვიზუალური ხელოვნების პოპულარიზაციისთვის"},
        {title:"💎 ღირებულებები", description:" ხარისხი, კრეატიულობა და საზოგადოება - ეს არის ჩვენი მთავარი პრინციპები."}
        
    ]
 const gradients = [
    "bg-gradient-to-br from-green-500 to-emerald-500",
    "bg-gradient-to-br from-cyan-500 to-blue-500",
    "bg-gradient-to-br from-purple-500 to-pink-500",
  ];

  return (
    <div className="grid md:grid-cols-3 gap-6">
      {cards.map((item, index) => (
        <div
          key={index}
          className={`${gradients[index]} p-8 rounded-2xl text-white shadow-xl`}
        >
          <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
          <p className="text-white text-opacity-90">{item.description}</p>
        </div>
      ))}
    </div>
  );
};

export default Mission;


        