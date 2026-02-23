import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface backendInterface {
    getConversation(participants: Array<Principal>): Promise<Array<string>>;
    sendMessage(participants: Array<Principal>, message: string): Promise<void>;
}
