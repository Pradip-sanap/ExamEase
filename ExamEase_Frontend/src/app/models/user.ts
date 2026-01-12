export class User {
    userId?: number | undefined = 0;
    fullName: string = "";
    username: string = "";
    email: string = "";
    phone: string = "";
    password: string = "";
    examUsers:any = 0 

    constructor(
        fullName: string,
        username: string,
        email: string,
        phone: string,
        password: string
      ) {
        this.fullName = fullName;
        this.username = username;
        this.email = email;
        this.phone = phone;
        this.password = password;
      }
}
