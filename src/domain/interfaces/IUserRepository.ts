export interface IUserRepository {
    findByEmail(email: string): Promise<any>; // Replace 'any' with User entity
    findById(id: string): Promise<any>;
    save(user: any): Promise<void>;
    update(user: any): Promise<void>;
}
