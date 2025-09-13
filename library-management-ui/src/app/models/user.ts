export class User {
    Id?:number;
    FullName:string;
    Email:string;
    Password:string;
    Role:string;
    constructor(){
        this.Email='';
        this.FullName='',
        this.Password='';
        this.Role='';
    }
}
