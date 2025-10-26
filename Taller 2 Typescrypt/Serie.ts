export class Serie{
    num: number;
    name: string;
    company: string;
    seasons: number;
    description: string;
    link: string;
    image: string;

    constructor(num: number, name:string, company:string, seasons:number, description: string,
        link: string, image:string){
            this.num = num;
            this.name =name;
            this.company=company;
            this.seasons = seasons;
            this.description=description;
            this.link=link;
            this.image=image;
        }

}