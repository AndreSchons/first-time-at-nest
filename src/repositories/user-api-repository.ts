export abstract class UserApiRepository {
    abstract create(name: string, userFunction: string): Promise<void>;
}