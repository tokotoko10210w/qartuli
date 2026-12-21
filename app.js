'use strict';

const grigolPortrait = 'https://georgianencyclopedia.ge/img/grigol_xanzteli%2C_s3269%2C_krebuli%2C302v.jpg';

// პლანეტების ნომრები მიჰყვება პერსონაჟების პირველ გამოჩენას თხზულებაში.
// სადაც ტექსტი რამდენიმე პირს ერთად წარმოაჩენს, ისინი ერთ პლანეტადაა გაერთიანებული.
const characters = [
  {
    id:'nerse', number:1, name:'ნერსე ერისთავი და მისი მეუღლე', short:'ნერსეს ოჯახი', ring:1, angle:238, color:'#c0a2e8',
    type:'ქართლის სამეფო კარი', era:'თხზულების დასაწყისი', place:'თავი II — გრიგოლის აღზრდა', connection:'აღმზრდელი ოჯახი',
    subtitle:'ოჯახი, რომელმაც გრიგოლის სულიერ გზას დასაბამი მისცა',
    description:'გრიგოლი წარჩინებული და მორწმუნე მშობლების შვილი იყო. ბავშვობა კი ქართლის ერისთავ ნერსეს კარზე გაატარა — ნერსეს მეუღლე, რომელიც გრიგოლის მამიდა იყო, მას შვილივით ზრდიდა.',
    story:'მერჩულე ხაზს უსვამს გრიგოლის ადრეულ სულიერ აღზრდას: იგი ბავშვობიდან მარხულობდა, სწავლობდა საეკლესიო წიგნებს და გამოირჩეოდა თავმდაბლობით. ნერსეს ოჯახი ამ აღზრდის გარემოა.',
    relations:'ნერსეს კარზე იზრდებოდა მომავალი ხანძთელი წინამძღოლი. შემდეგ, როცა გრიგოლი მღვდლად აკურთხეს, მან ქართლი დატოვა და თანამოღვაწეებთან ერთად ტაო-კლარჯეთისკენ გაემართა.'
  },
  {
    id:'saba', number:2, name:'საბა (საბან)', short:'საბა', ring:1, angle:326, color:'#7fcbd6',
    type:'გრიგოლის თანამოღვაწე', era:'თავი V და შემდგომი ეპიზოდები', place:'იშხანი', connection:'დედისდისწული და თანამგზავრი',
    subtitle:'გრიგოლის უახლოესი თანამოღვაწე და იშხნის ეპისკოპოსი',
    description:'საბა, რომელსაც საბანსაც უწოდებდნენ, გრიგოლის დედისდისწული იყო. იგი იმ ოთხ თანამოაზრეთაგან ერთ-ერთია, რომლებმაც ერთად დატოვეს ქართლი და სამონასტრო მოღვაწეობა დაიწყეს.',
    story:'საბა მოგვიანებით იშხნის ხელმეორედ აღმშენებელი და მისი ეპისკოპოსი გახდა. გრიგოლთან ერთად გაემგზავრა კონსტანტინოპოლში, რათა საბაწმინდის მონასტრის წესდება მოეპოვებინათ.',
    relations:'თავდაპირველად გრიგოლთან, თეოდორესა და ქრისტეფორესთან ერთად მოღვაწეობდა ხანძთაში. მოგვიანებით იშხანში გადავიდა და იქ სულიერი ცხოვრების მოწყობას შეუდგა.'
  },
  {
    id:'theodore', number:3, name:'თეოდორე', short:'თეოდორე', ring:1, angle:58, color:'#a9c5eb',
    type:'გრიგოლის თანამოღვაწე', era:'თავი V; კვლავ თავი XXX', place:'ნეძვი', connection:'თანამგზავრი და მონასტრის დამაარსებელი',
    subtitle:'ნეძვის მონასტრის დამაარსებელი',
    description:'თეოდორე გრიგოლის ერთ-ერთი პირველი თანამოღვაწეა. საბასთან და ქრისტეფორესთან ერთად იგი იმ ოთხეულში შედიოდა, რომელიც სულიერმა სიყვარულმა და საერთო მიზანმა გააერთიანა.',
    story:'მოგვიანებით თეოდორემ ქრისტეფორესთან ერთად ხანძთა დატოვა და ქართლ-სამცხის მხარეში ახალი მონასტრული კერები დააარსა. მის მიერ დაარსებულ სავანეს ნეძვი ეწოდა.',
    relations:'გრიგოლი თეოდორესა და ქრისტეფორეს ახალ წამოწყებას მხარს უჭერს და მათ ძმებს უნაწილებს, რათა მონასტრებს შორის სულიერი ერთობა შენარჩუნდეს.'
  },
  {
    id:'christopher', number:4, name:'ქრისტეფორე', short:'ქრისტეფორე', ring:1, angle:148, color:'#d1b5e6',
    type:'გრიგოლის თანამოღვაწე', era:'თავი V; კვლავ თავი XXX', place:'კჳრიკეწმინდა', connection:'თანამგზავრი და მონასტრის დამაარსებელი',
    subtitle:'კჳრიკეწმინდის მონასტრის დამაარსებელი',
    description:'ქრისტეფორე გრიგოლის პირველი თანამოღვაწეების წრეს ეკუთვნის. მასთან ერთად ქართლიდან წამოსულმა ქრისტეფორემ ხანძთაში მიიღო სულიერი გამოცდილება და შემდეგ საკუთარი სამონასტრო კერა შექმნა.',
    story:'თეოდორესთან ერთად მან ქართლში ახალი სავანე დააარსა, რომელსაც კჳრიკეწმინდა ეწოდა. თხზულება ხაზს უსვამს, რომ გრიგოლი მათ საქმიანობას ხელს უწყობდა და მონასტერთა ერთიანობას უფრთხილდებოდა.',
    relations:'გრიგოლის სულიერი შვილია. თეოდორესთან ერთად აშენებს ახალ მონასტრებს; მისი თანამოღვაწეობა ხანძთის გავლენის სხვა მხარეებზე გავრცელებას აჩვენებს.'
  },
  {
    id:'giorgi-opiza', number:5, name:'ოპიზის მამა გიორგი', short:'მამა გიორგი', ring:2, angle:12, color:'#8ec8b5',
    type:'ოპიზის მონასტერი', era:'ქართლის დატოვების შემდეგ', place:'ოპიზა', connection:'პირველი მონასტრული თავშესაფარი',
    subtitle:'ოპიზის სავანის წინამძღვარი',
    description:'ქართლიდან წამოსული გრიგოლი და მისი თანამგზავრები თავდაპირველად ოპიზაში მივიდნენ. მამა გიორგი, რომელიც იქაურ სავანეს ხელმძღვანელობდა, მათ სიყვარულითა და პატივით შეხვდა.',
    story:'გრიგოლმა და მისმა თანამოღვაწეებმა ოპიზაში გარკვეული დრო დაყვეს. ეს მონაკვეთი მათთვის მონასტრული წესის გაცნობასა და შემდგომი მოღვაწეობისთვის მომზადების ეტაპია.',
    relations:'ოპიზა არის პირველი მნიშვნელოვანი გაჩერება გრიგოლისა და მისი თანამგზავრების გზაზე. ოპიზელ მამებთან კავშირი მოგვიანებითაც გრძელდება.'
  },
  {
    id:'huedios', number:6, name:'ხუედიოსი', short:'ხუედიოსი', ring:2, angle:57, color:'#83b4ca',
    type:'განდეგილი მამა', era:'თავი VI', place:'ხანძთა', connection:'ხანძთის პირველი განდეგილი',
    subtitle:'მარტოდმყოფი ბერი, რომელიც გრიგოლს ხანძთაში დახვდა',
    description:'ხუედიოსი ხანძთაში მარტო მცხოვრები მართალი და წმინდა ბერი იყო. როდესაც გრიგოლი მას შეხვდა, ხუედიოსმა სთხოვა, როგორც მღვდელს, დაელოცა იგი.',
    story:'ხუედიოსმა გრიგოლს თავისი მღვიმის ადგილიც აჩვენა და შემდეგ იქ განმარტოვდა. მისი ცხოვრების ეპიზოდი ხანძთის უდაბნო გარემოსა და იქ არსებულ ადრეულ სამონასტრო ტრადიციას წარმოაჩენს.',
    relations:'გრიგოლის მოსვლამდე ხანძთაში განმარტოებით ცხოვრობდა. მისი შეხვედრა გრიგოლთან წინ უძღვის მონასტრის აშენებისა და ძმათა შეკრების ამბავს.'
  },
  {
    id:'ashot', number:7, name:'აშოტ კურაპალატი', short:'აშოტი', ring:2, angle:103, color:'#e1b36d',
    type:'ტაო-კლარჯეთის მთავარი', era:'თავი IX და შემდგომი ეპიზოდები', place:'ტაო-კლარჯეთი', connection:'მონასტერთა მფარველი',
    subtitle:'მმართველი, რომლის მხარდაჭერამ მონასტრულ მშენებლობას ხელი შეუწყო',
    description:'აშოტ კურაპალატი ტაო-კლარჯეთის მმართველი და ქრისტიანული ეკლესიების მშენებლობის ხელშემწყობი იყო. გრიგოლს დიდი პატივით ეპყრობოდა და მის სამონასტრო საქმიანობას მხარს უჭერდა.',
    story:'აშოტმა გრიგოლს ხანძთისთვის საჭირო ადგილები და შატბერდის სავანის დასაარსებლად მიწა შესწირა. გრიგოლი მას სულიერ რჩევებსაც აძლევდა და საჭიროებისას ამხელდა კიდეც.',
    relations:'მისი ოჯახი, მათ შორის შვილები, თხზულების შემდგომ ეპიზოდებშიც ჩნდება. აშოტის მხარდაჭერა აჩვენებს, როგორ თანამშრომლობდნენ სასულიერო მოღვაწეები და საერო ხელისუფლება.'
  },
  {
    id:'gabriel', number:8, name:'გაბრიელ დაფანჩული და მარიამი', short:'გაბრიელი და მარიამი', ring:2, angle:148, color:'#d6aa83',
    type:'საერო შემწენი', era:'თავები IX–X', place:'ტაო-კლარჯეთი · გუნათლე', connection:'მონასტერთა მშენებლობის შემწენი',
    subtitle:'გრიგოლის პირველი მნიშვნელოვანი საერო მხარდამჭერები',
    description:'გაბრიელ დაფანჩული დიდებული აზნაური იყო. მისი მეუღლე მარიამი გრიგოლს პატივით შეხვდა და მასპინძლობა გაუწია, ხოლო გაბრიელმა მოგვიანებით მონასტრების მშენებლობას მატერიალური დახმარება გაუწია.',
    story:'გაბრიელმა გრიგოლს ქვითკირის ეკლესიის მშენებლობისთვის ქვითხუროები და საჭირო მასალა მიაწოდა. მისი თხოვნით გრიგოლმა გუნათლესთან დედათა მონასტრის დაარსებაზეც იზრუნა.',
    relations:'გაბრიელის ოჯახი ხანძთის მშენებლობის ერთ-ერთი მთავარი შემწეა. ტექსტში მათი მხარდაჭერა სულიერი მოღვაწეობისა და საერო ქველმოქმედების თანამშრომლობის მაგალითად გვევლინება.'
  },
  {
    id:'gabriel-sons', number:9, name:'გაბრიელის ოთხი ვაჟი', short:'გაბრიელის ვაჟები', ring:2, angle:194, color:'#c9a2bd',
    type:'დაფანჩულთა ოჯახი', era:'თავი X', place:'გაბრიელის ოჯახი', connection:'შემწეთა მომდევნო თაობა',
    subtitle:'პატრიკი, გუარამი, არშუში და აბულასათი',
    description:'გაბრიელ დაფანჩულმა გრიგოლს თავისი ოთხი ვაჟი გააცნო: პატრიკი, გუარამი, არშუში და აბულასათი. მათი მოხსენიება ოჯახისა და მისი გავლენის მნიშვნელობას უსვამს ხაზს.',
    story:'გაბრიელი გრიგოლს სთავაზობს, რომ ოჯახმა მატერიალური სიკეთეებით, ხოლო მონასტერმა ლოცვითა და სულიერი მსახურებით ერთმანეთს ხელი შეუწყონ.',
    relations:'ეს პლანეტა გაბრიელისა და მარიამის პლანეტის თანამგზავრია: პერსონაჟები თხზულებაში ერთი ოჯახის წევრებად არიან წარმოჩენილი.'
  },
  {
    id:'febronia', number:10, name:'დედა ფებრონია', short:'ფებრონია', ring:2, angle:240, color:'#d7b6d9',
    type:'მერეს დედათა მონასტერი', era:'თავი XI და შემდგომი ეპიზოდები', place:'მერე', connection:'გრიგოლის სულიერი მეგობარი',
    subtitle:'მერეს დედათა მონასტრის წინამძღვარი',
    description:'ფებრონია სამცხიდან მოვიდა და მერეში დამკვიდრდა. იგი სულიერი ცხოვრებითა და სათნოებით გამოირჩეოდა; გრიგოლთან ახლო სულიერი მეგობრობა აკავშირებდა.',
    story:'ფებრონია ზენონს იღებს და გრიგოლთან მიჰყავს. მოგვიანებით იგი გრიგოლის მოხუც დედასაც შეიფარებს და დახმარებას აღუთქვამს. სხვა ეპიზოდებშიც ფებრონია სულიერი სიმტკიცისა და თანაგრძნობის სახეა.',
    relations:'გრიგოლის თანამოაზრეა. მისი მონასტერი მნიშვნელოვანი ადგილი ხდება როგორც ზენონის, ისე გრიგოლის დედის ამბავში.'
  },
  {
    id:'etiphane-matoi', number:11, name:'ეტიფანე და მღვდელი მატოი', short:'ეტიფანე და მატოი', ring:2, angle:284, color:'#9dc5b1',
    type:'ახალი თანამოღვაწეები', era:'თავი XII', place:'ქართლი → ხანძთა', connection:'გრიგოლის ადრეული მეგობრები',
    subtitle:'ქართლიდან მოსული სასულიერო პირები',
    description:'თხზულების XII თავში ხანძთაში ქართლიდან მოდიან მამა ეტიფანე და მღვდელი მატოი. მერჩულე აღნიშნავს, რომ ისინი გრიგოლის ძველი მეგობრები იყვნენ.',
    story:'მათი მოსვლა ხანძთის საძმოს ზრდასა და გრიგოლის გარშემო სულიერი თანამოღვაწეების შეკრებას აჩვენებს.',
    relations:'ისინი გრიგოლის ადრეულ მეგობრებად არიან მოხსენიებული და ხანძთის მონასტრულ საზოგადოებას უერთდებიან.'
  },
  {
    id:'zenon', number:12, name:'ზენონი', short:'ზენონი', ring:2, angle:328, color:'#7fa8c8',
    type:'გრიგოლის მოწაფე', era:'თავი XII და გვიანდელი ეპიზოდები', place:'სამცხე · ხანძთა', connection:'სულიერი შვილი და ერთგული მოწაფე',
    subtitle:'სამცხელი ახალგაზრდა, რომელმაც მონაზვნობა აირჩია',
    description:'ზენონი სამცხის წარჩინებული ოჯახის შვილი იყო. მშობლების გარდაცვალების შემდეგ მას მონაზვნობა სურდა. როდესაც პირად შურისძიებასა და ძალადობაზე უარი თქვა, თავისი ქონება დას დაუტოვა და ფებრონიას მიაკითხა.',
    story:'ფებრონიამ ზენონი გრიგოლთან მიიყვანა. ზენონი ხანძთაში დარჩა და სიბერემდე გრიგოლის სულიერ შვილად და მონასტრის ერთგულ დამცველად ითვლებოდა.',
    relations:'გრიგოლის მოწაფეა; ფებრონია მისი ხანძთაში მოხვედრის შუამავალია. გვიანდელ მონაკვეთებში ზენონი გრიგოლთან ერთადაც გვხვდება.'
  },
  {
    id:'ashot-sons', number:13, name:'აშოტის შთამომავლები', short:'აშოტის ოჯახი', ring:3, angle:8, color:'#d6a76e',
    type:'სამეფო ოჯახი', era:'აშოტის გარდაცვალების შემდეგ და მოგვიანებით', place:'ტაო-კლარჯეთის პოლიტიკური ცხოვრება', connection:'მონასტრების შემდგომი მფარველები',
    subtitle:'ბაგრატი, ადარნასე, გუარამ მამფალი და გურგენი',
    description:'აშოტის გარდაცვალების შემდეგ მისი ვაჟები — ბაგრატი, ადარნასე და გუარამი — თხზულების პოლიტიკურ და საეკლესიო ამბებში ჩნდებიან. მოგვიანებით მნიშვნელოვანი ხდება გურგენ კურაპალატიც.',
    story:'ბაგრატი შატბერდისა და იშხნის მონასტრების მხარდაჭერით იხსენიება. ადარნასეს ეპიზოდი მის მეუღლეს, ბევრეულს უკავშირდება; გუარამ მამფალი კი არსენის კათოლიკოსად არჩევის საკითხში მონაწილეობს. გურგენი ხანძთის ახალი ეკლესიის დასრულებას უწყობს ხელს.',
    relations:'ეს პლანეტა აშოტ კურაპალატის ოჯახურ და პოლიტიკურ კავშირებს აერთიანებს. თითოეული მათგანი სხვადასხვა მონაკვეთში უკავშირდება გრიგოლის სულიერ გავლენას.'
  },
  {
    id:'demetre-ilarion', number:14, name:'დემეტრე და ილარიონი', short:'დემეტრე და ილარიონი', ring:3, angle:42, color:'#7da9ba',
    type:'აფხაზეთისა და ქართლის ეპიზოდები', era:'თხზულების შუა ნაწილი', place:'აფხაზეთი · უბისი', connection:'გრიგოლის სამონასტრო მისიის შემწენი',
    subtitle:'მმართველი და მონასტრის წინამძღვრად დადგენილი მოღვაწე',
    description:'გრიგოლის სამონასტრო მოღვაწეობა ტაო-კლარჯეთს სცდება. აფხაზეთის მეფე დემეტრე მას კეთილად ხვდება და ახალი მონასტრისთვის ადგილის მოძიებას სთავაზობს. ქართლში გრიგოლი უბისის სავანის დაარსებასაც უკავშირდება.',
    story:'ამ მონაკვეთში გრიგოლის გავლენა სხვა ქართულ მხარეებშიც ვრცელდება. ილარიონი ტექსტის ამავე სამონასტრო გაფართოების ხაზში იხსენიება.',
    relations:'დემეტრე საერო მმართველის სახეა, რომელიც გრიგოლის სულიერ-სამშენებლო საქმიანობას მხარს უჭერს. ილარიონი მონასტრული ორგანიზების ხაზს უკავშირდება.'
  },
  {
    id:'mirian-kravi', number:15, name:'მირიანი და კრავი', short:'მირიანი და კრავი', ring:3, angle:76, color:'#c7ae86',
    type:'არსენის ოჯახური გარემო', era:'არსენის ბავშვობის ეპიზოდი', place:'აფხაზეთის მხარე', connection:'არსენის ოჯახი',
    subtitle:'პირები, რომელთა ოჯახურ წრესაც ახალგაზრდა არსენი უკავშირდება',
    description:'თხზულების ამ მონაკვეთში მირიანი და კრავი არსენის ოჯახურ წარმომავლობასთან არიან დაკავშირებული. მათი მოხსენიება ამზადებს არსენის შემდგომი სულიერი და საეკლესიო გზის თხრობას.',
    story:'არსენი ჯერ კიდევ ახალგაზრდაა, როდესაც მისი გზა გრიგოლისა და გრიგოლის მოწაფეების სულიერ წრეს უკავშირდება. მოგვიანებით იგი ქართლის კათოლიკოსი ხდება.',
    relations:'ეს პერსონაჟები არსენის ბიოგრაფიულ ხაზს უკავშირდებიან; მათი პლანეტა არსენის პლანეტასთან ახლოსაა განთავსებული.'
  },
  {
    id:'arseni', number:16, name:'არსენი', short:'არსენი', ring:3, angle:109, color:'#cda98b',
    type:'გრიგოლის მოწაფე', era:'ახალგაზრდობის ეპიზოდიდან საეკლესიო კრებამდე', place:'ქართლი · მცხეთა', connection:'გრიგოლის აღზრდილი',
    subtitle:'მომავალი ქართლის კათოლიკოსი',
    description:'არსენი გრიგოლის სულიერი აღზრდის წრეს ეკუთვნის. თეოდორე და ქრისტეფორე მას და ეფრემს ზრდიან; მოგვიანებით არსენი ქართლის კათოლიკოსი ხდება.',
    story:'ჯავახეთის საეკლესიო კრებაზე არსენის კანონიკური არჩევის საკითხი განხილვის საგანი ხდება. გრიგოლი მის მხარდაჭერას ითხოვს და საეკლესიო წესრიგის დაცვას ცდილობს.',
    relations:'ეფრემთან ერთად გრიგოლის მოწაფეა. გუარამ მამფალთან და ეპისკოპოსებთან დაკავშირებული კრების ეპიზოდში მისი მომავალი საეკლესიო თანამდებობა მტკიცდება.'
  },
  {
    id:'efrem', number:17, name:'ეფრემი', short:'ეფრემი', ring:3, angle:143, color:'#8fbec2',
    type:'გრიგოლის მოწაფე', era:'მოწაფეობისა და ჯავახეთის კრების ეპიზოდები', place:'აწყური · სამცხე', connection:'გრიგოლის აღზრდილი',
    subtitle:'აწყურის ეპისკოპოსი და ქართული ეკლესიის მნიშვნელოვანი მოღვაწე',
    description:'ეფრემი არსენთან ერთად გრიგოლის აღზრდილ მოწაფეთა შორისაა. იგი არსენზე უფროსად არის მოხსენიებული და მოგვიანებით სამცხის აწყურის ეპისკოპოსი ხდება.',
    story:'ეფრემის სახელს უკავშირდება ქართლში მირონის კურთხევის საკითხი: იერუსალიმის პატრიარქის თანხმობით იგი ამ წესის დამკვიდრებას უწყობს ხელს.',
    relations:'ეფრემი არსენის სულიერი თანამოძმეა. ორივე გრიგოლის მოწაფეთა თაობას წარმოადგენს და ქართული ეკლესიის განვითარებაში მნიშვნელოვან როლს ასრულებს.'
  },
  {
    id:'mother-basil', number:18, name:'გრიგოლის დედა და ბასილი ხანძთელი', short:'დედა და ბასილი', ring:3, angle:176, color:'#d6b3a0',
    type:'ოჯახური და მონასტრული ეპიზოდი', era:'თავი XXIX', place:'მერე · ხანძთა', connection:'დედა — გრიგოლის ოჯახი; ბასილი — ხანძთის წინამძღვრობა',
    subtitle:'მოხუცი დედის მონახულება და ხანძთის მომავალი წინამძღოლი',
    description:'გრიგოლი მერეში ხვდება თავის მოხუც დედას, რომელიც შვილის ამბით გახარებულია. გრიგოლი მასზე ზრუნვას ფებრონიას ანდობს. ამავე თავში მერჩულე ახსენებს ბასილის, რომელიც მოგვიანებით ხანძთის წინამძღვრად მოღვაწეობს.',
    story:'დედა მერეში ფებრონიას მონასტერში მიიღეს. გრიგოლმა მას პატივით უმასპინძლა და მისი ცხოვრების მოწყობაზე იზრუნა. ტექსტი იქვე გვამცნობს ბასილის დაბადებისა და ხანძთაში ხანგრძლივი წინამძღვრობის შესახებ.',
    relations:'დედის ამბავი ფებრონიას პლანეტას უკავშირდება. ბასილი კი ხანძთის მონასტრის მომდევნო თაობის წინამძღვრად არის წარმოდგენილი.'
  },
  {
    id:'mikiel', number:19, name:'მიქაელ პარეხელი', short:'მიქაელი', ring:3, angle:209, color:'#93b1a2',
    type:'განდეგილი მამა', era:'თავი XXXI–XXXII', place:'პარეხთა', connection:'გრიგოლის მეგობარი',
    subtitle:'მიძნაძოროდან მოსული მეუდაბნოე',
    description:'მიქაელ დიდი მეუდაბნოე იყო, რომელიც მიძნაძოროდან ხანძთაში მივიდა. იგი გრიგოლის მეგობარი იყო და შემდეგ პარეხთა მოინახულა, სადაც განმარტოებით ცხოვრება აირჩია.',
    story:'გრიგოლის რჩევით მიქაელმა პარეხთა დაიმკვიდრა. თხზულება მის ხანგრძლივ მოღვაწეობასა და სულიერ განმარტოებას უსვამს ხაზს.',
    relations:'გრიგოლის მეგობარია. მისი ეპიზოდი კლარჯეთის სხვა სავანეებსა და განდეგილ მამათა სულიერ ცხოვრებას გვაცნობს.'
  },
  {
    id:'bevreuli', number:20, name:'ბევრეული / ანასტასია', short:'ბევრეული', ring:3, angle:242, color:'#d5a8b5',
    type:'სამეფო ოჯახის ეპიზოდი', era:'თხზულების გვიანდელი მონაკვეთი', place:'მერე · სამეფო კარი', connection:'გრიგოლისა და ფებრონიას თანაგრძნობის მიმღები',
    subtitle:'ადარნასეს მეუღლე, რომელმაც მონაზვნური ცხოვრება აირჩია',
    description:'ბევრეული ადარნასეს მეუღლეა. უსამართლო ეჭვისა და ცილისწამების გამო იგი სამეფო კარს ტოვებს და მერეში, ფებრონიასთან, მონაზვნურ ცხოვრებას იწყებს; მას ანასტასია ეწოდება.',
    story:'ფებრონია ბევრეულს შეიფარებს. მოგვიანებით ადარნასე საკუთარ შეცდომას აცნობიერებს, ხოლო ანასტასია პატიებასა და თანაგრძნობას ავლენს.',
    relations:'მისი ამბავი ფებრონიასა და ადარნასეს უკავშირდება. ეპიზოდი გრიგოლისა და ფებრონიას ზნეობრივი სიმტკიცის წარმოჩენას ემსახურება.'
  },
  {
    id:'sahak-tsqiri', number:21, name:'საჰაკი და ცქირი', short:'საჰაკი და ცქირი', ring:3, angle:276, color:'#b58e9a',
    type:'საეკლესიო დაპირისპირება', era:'თხზულების გვიანდელი მონაკვეთი', place:'ანჩი · თბილისი · ხანძთა', connection:'გრიგოლის მოწინააღმდეგეები',
    subtitle:'ეპიზოდი, რომელშიც გრიგოლი საეკლესიო წესრიგის დაცვას ცდილობს',
    description:'თბილისის ამირა საჰაკი მხარს უჭერს ცქირს, რომელიც ანჩის საეპისკოპოსო კათედრას იკავებს. ცქირის საქციელი კლარჯეთის მამათა და გრიგოლის წინააღმდეგობას იწვევს.',
    story:'გრიგოლი ცქირის მოქმედებებს საეკლესიო წესებისა და მონასტრული მშვიდობის დარღვევად მიიჩნევს. ტექსტში აღწერილია მისი მხილება და ცქირის წინააღმდეგ მიღებული საეკლესიო ზომები.',
    relations:'ეს პლანეტა გრიგოლის ცხოვრების გვიანდელ დაპირისპირებას აღნიშნავს. აქ მთავარი თემა საეკლესიო დამოუკიდებლობა და სულიერი წინამძღოლის პასუხისმგებლობაა.'
  },
  {
    id:'makari', number:22, name:'მაკარი ოპიზელი', short:'მაკარი', ring:3, angle:310, color:'#a7b7cd',
    type:'ოპიზის მამა', era:'თავები LXXV–LXXVI', place:'ოპიზა · ხანძთა', connection:'გრიგოლის გვიანდელი თანამოსაუბრე',
    subtitle:'ოპიზელი მამა, რომელიც სიცოცხლის მიწურულს გრიგოლს ხვდება',
    description:'მაკარი ოპიზელი გრიგოლთან მისი სიცოცხლის მიწურულს მიდის. მათი შეხვედრა სულიერ საუბარს ეხება და მონასტრული წესისა და სარწმუნოების საკითხებს წარმოაჩენს.',
    story:'მაკარი გრიგოლს ეკითხება, როგორ უნდა მოიქცნენ ნათლობის საკითხში განსხვავებული აღმსარებლობის მქონე ოჯახების შვილების მიმართ. გრიგოლი პასუხობს ეკლესიის სწავლების შესაბამისად.',
    relations:'მაკარი გრიგოლის ძველი სულიერი სამყაროს — ოპიზის — წარმომადგენელია. მათი საუბარი თხზულების დასასრულისკენ, გრიგოლის გარდაცვალებამდე ცოტა ხნით ადრეა მოთავსებული.'
  }
];

const grigol = {
  id:'grigol', number:0, name:'გრიგოლ ხანძთელი', short:'გრიგოლი', ring:0, color:'#f2bd60',
  type:'მთავარი პერსონაჟი · მზე', era:'759–861', place:'ხანძთა და შატბერდი · ტაო-კლარჯეთი', connection:'სულიერი მამა და წინამძღოლი',
  subtitle:'ტაო-კლარჯეთის სამონასტრო ცხოვრების აღმშენებელი',
  description:'გრიგოლ ხანძთელი VIII–IX საუკუნეების ქართველი სასულიერო მოღვაწე და მწიგნობარია. იგი ქართლში, წარჩინებულ ოჯახში დაიბადა და ნერსე ერისთავის კარზე იზრდებოდა. მღვდლად კურთხევის შემდეგ, როცა მის ეპისკოპოსად დადგენასაც აპირებდნენ, მან ქართლი დატოვა და ტაო-კლარჯეთში სამონასტრო მოღვაწეობას შეუდგა.',
  story:'გრიგოლმა თანამოღვაწეებთან ერთად ხანძთის მონასტერი დააარსა და შატბერდის, გუნათლის ვანისა და მერეს სამონასტრო ცხოვრებას შეუწყო ხელი. მისი მოწაფეები სხვა სავანეებსაც აარსებდნენ. იგი კლარჯეთის მონასტრების არქიმანდრიტი გახდა და სიცოცხლის ბოლოს ძმებს ერთობისა და ურთიერთსიყვარულისკენ მოუწოდებდა.',
  relations:'მის გარშემო ერთიანდებიან სულიერი თანამოღვაწეები, მოწაფეები, მონასტერთა მშენებლობის შემწენი და საერო მმართველები. გრიგოლის გავლენა სცდება ერთ მონასტერს და მთელი ტაო-კლარჯეთის სულიერ-კულტურულ ცხოვრებას მოიცავს.'
};

const allEntries = [grigol, ...characters];
const galaxyScreen = document.getElementById('galaxyScreen');
const profileScreen = document.getElementById('profileScreen');
const planetLayer = document.getElementById('planetLayer');
const solarSystem = document.getElementById('solarSystem');
let currentIndex = 0;
let previousFocus = null;

const $ = (id) => document.getElementById(id);

function makeStars(){
  const layer = $('starfield');
  const fragment = document.createDocumentFragment();
  for(let i=0;i<78;i++){
    const star = document.createElement('span');
    star.className = 'tiny-star';
    const x = (i * 47.73 + 11) % 100;
    const y = (i * 31.17 + 7) % 100;
    const s = i % 9 === 0 ? 2 : (i % 3 === 0 ? 1.5 : 1);
    star.style.cssText = `left:${x}%;top:${y}%;width:${s}px;height:${s}px;animation-delay:${(i%13)*-.37}s;opacity:${.25 + (i%5)*.12}`;
    fragment.appendChild(star);
  }
  layer.appendChild(fragment);
}

function buildPlanets(){
  const counts = {1:4,2:8,3:10};
  const indices = {1:0,2:0,3:0};
  characters.forEach((item)=>{
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'planet';
    button.dataset.id = item.id;
    button.setAttribute('aria-label', `${item.number}. ${item.name}`);
    button.style.setProperty('--planet', item.color);
    const radius = item.ring === 1 ? {x:14.3,y:15.1} : item.ring === 2 ? {x:24.5,y:25.2} : {x:35.4,y:36.3};
    // თითოეული პლანეტა თავის ორბიტაზე ტექსტის გამოჩენის რიგითაა განლაგებული.
    const angle = item.angle * Math.PI / 180;
    const x = 50 + radius.x * Math.cos(angle);
    const y = 50 + radius.y * Math.sin(angle);
    button.style.left = `${x}%`;
    button.style.top = `${y}%`;
    button.innerHTML = `<span class="planet-number">${String(item.number).padStart(2,'0')}</span><span class="planet-tooltip">${item.name}</span>`;
    button.addEventListener('click',()=>openProfile(item.id, button));
    planetLayer.appendChild(button);
    indices[item.ring]++;
  });
}

function openProfile(id, trigger){
  const index = allEntries.findIndex(item=>item.id===id);
  if(index < 0) return;
  currentIndex = index;
  previousFocus = trigger || document.activeElement;
  const entry = allEntries[index];
  solarSystem.classList.add('is-zooming');
  galaxyScreen.classList.remove('is-active');
  profileScreen.classList.add('is-active','is-entering');
  profileScreen.setAttribute('aria-hidden','false');
  galaxyScreen.setAttribute('aria-hidden','true');
  renderProfile(entry);
  window.setTimeout(()=>profileScreen.classList.add('is-ready'),60);
  window.setTimeout(()=>{ $('backButton').focus({preventScroll:true}); },420);
}

function renderProfile(entry){
  $('profileType').textContent = entry.type;
  $('profileEra').textContent = entry.era;
  $('profileTitle').textContent = entry.name;
  $('profileSubtitle').textContent = entry.subtitle;
  $('profileDescription').textContent = entry.description;
  $('profilePlace').textContent = entry.place;
  $('profileConnection').textContent = entry.connection;
  $('profileStory').textContent = entry.story;
  $('profileRelations').textContent = entry.relations;
  $('profileCounter').textContent = entry.number === 0 ? 'მზე / 22' : `${String(entry.number).padStart(2,'0')} / 22`;
  $('artIndex').textContent = entry.number === 0 ? 'მზე · მთავარი' : `პლანეტა · ${String(entry.number).padStart(2,'0')}`;
  $('artName').textContent = entry.number === 0 ? 'სულიერი წინამძღოლი' : entry.short;
  const image = $('profileImage');
  const fallback = $('portraitFallback');
  const frame = $('portraitFrame');
  if(entry.id === 'grigol'){
    image.src = grigolPortrait;
    image.alt = 'გრიგოლ ხანძთელის ისტორიული ქართული მინიატურა';
    image.classList.remove('is-hidden');
    fallback.style.display = 'none';
    frame.classList.remove('generic-art');
  }else{
    image.removeAttribute('src');
    image.classList.add('is-hidden');
    fallback.style.display = 'flex';
    fallback.querySelector('span').textContent = entry.name.trim().charAt(0);
    fallback.querySelector('small').textContent = entry.short;
    frame.classList.add('generic-art');
  }
  const dots = $('navDots');
  dots.innerHTML = '';
  allEntries.forEach((item,i)=>{
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = i === index ? 'active' : '';
    dot.setAttribute('aria-label', `${item.name} — გახსნა`);
    dot.title = item.name;
    dot.addEventListener('click',()=>{currentIndex=i;renderProfile(allEntries[i]);animateContent();});
    dots.appendChild(dot);
  });
  $('prevButton').disabled = index === 0;
  $('nextButton').disabled = index === allEntries.length - 1;
  $('profileContent').scrollTop = 0;
  animateContent();
}

function animateContent(){
  const content = $('profileContent');
  content.style.animation = 'none';
  void content.offsetWidth;
  content.style.animation = '';
}

function closeProfile(){
  profileScreen.classList.remove('is-active','is-ready');
  profileScreen.classList.add('is-entering');
  profileScreen.setAttribute('aria-hidden','true');
  galaxyScreen.classList.add('is-active');
  galaxyScreen.setAttribute('aria-hidden','false');
  solarSystem.classList.remove('is-zooming');
  window.setTimeout(()=>{
    if(previousFocus && typeof previousFocus.focus === 'function') previousFocus.focus({preventScroll:true});
  },350);
}

function moveProfile(delta){
  const next = Math.max(0,Math.min(allEntries.length-1,currentIndex+delta));
  if(next===currentIndex) return;
  currentIndex = next;
  renderProfile(allEntries[currentIndex]);
}

function openGuide(){
  $('guideModal').classList.add('is-open');
  $('guideModal').setAttribute('aria-hidden','false');
  $('closeGuide').focus({preventScroll:true});
}
function closeGuide(){
  $('guideModal').classList.remove('is-open');
  $('guideModal').setAttribute('aria-hidden','true');
  $('helpButton').focus({preventScroll:true});
}

$('sunButton').addEventListener('click',()=>openProfile('grigol',$('sunButton')));
$('startButton').addEventListener('click',()=>openProfile('grigol',$('startButton')));
$('backButton').addEventListener('click',closeProfile);
$('prevButton').addEventListener('click',()=>moveProfile(-1));
$('nextButton').addEventListener('click',()=>moveProfile(1));
$('helpButton').addEventListener('click',openGuide);
$('closeGuide').addEventListener('click',closeGuide);
$('closeGuideStart').addEventListener('click',closeGuide);
$('guideModal').addEventListener('click',(event)=>{if(event.target === $('guideModal')) closeGuide();});
$('profileImage').addEventListener('error',()=>{
  $('profileImage').classList.add('is-hidden');
  $('portraitFallback').style.display='flex';
});

document.addEventListener('keydown',(event)=>{
  if(event.key === 'Escape'){
    if($('guideModal').classList.contains('is-open')) closeGuide();
    else if(profileScreen.classList.contains('is-active')) closeProfile();
  }
  if(profileScreen.classList.contains('is-active') && !event.altKey && !event.ctrlKey && !event.metaKey){
    if(event.key === 'ArrowLeft') moveProfile(-1);
    if(event.key === 'ArrowRight') moveProfile(1);
  }
});

makeStars();
buildPlanets();
