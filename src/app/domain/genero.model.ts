export class Genero {
    id?:number;
    nombreGenero:string;
    constructor(id?:number, nombre?:string){
        this.id = id;
        this.nombreGenero = nombre || '';
    }
}
