import Map "mo:core/Map";
import List "mo:core/List";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";

actor {
  type Conversation = {
    participants : [Principal];
    messages : List.List<Text>;
  };

  let conversations = Map.empty<Text, Conversation>();

  func conversationKey(participants : [Principal]) : Text {
    participants.sort().toText();
  };

  public shared ({ caller }) func sendMessage(participants : [Principal], message : Text) : async () {
    let key = conversationKey(participants);
    switch (conversations.get(key)) {
      case (?conversation) {
        conversation.messages.add(message);
      };
      case (null) {
        conversations.add(
          key,
          {
            participants;
            messages = List.fromArray([message]);
          },
        );
      };
    };
  };

  public query ({ caller }) func getConversation(participants : [Principal]) : async [Text] {
    let key = conversationKey(participants);
    switch (conversations.get(key)) {
      case (null) {
        Runtime.trap("Conversation does not exist");
      };
      case (?conversation) {
        conversation.messages.toArray();
      };
    };
  };
};
