import type { INodeProperties } from 'n8n-workflow';

export const usersTeamDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					]
				}
			},
			"options": [
				{
					"name": "Users List Joined Teams",
					"value": "Users List Joined Teams",
					"action": "List joinedTeams",
					"description": "Get the teams in Microsoft Teams that the user is a direct member of.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams"
						}
					}
				},
				{
					"name": "Users Create Joined Teams",
					"value": "Users Create Joined Teams",
					"action": "Create new navigation property to joinedTeams for users",
					"description": "Create new navigation property to joinedTeams for users",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams"
						}
					}
				},
				{
					"name": "Users Delete Joined Teams",
					"value": "Users Delete Joined Teams",
					"action": "Delete navigation property joinedTeams for users",
					"description": "Delete navigation property joinedTeams for users",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}"
						}
					}
				},
				{
					"name": "Users Get Joined Teams",
					"value": "Users Get Joined Teams",
					"action": "Get joinedTeams from users",
					"description": "Get joinedTeams from users",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}"
						}
					}
				},
				{
					"name": "Users Update Joined Teams",
					"value": "Users Update Joined Teams",
					"action": "Update the navigation property joinedTeams in users",
					"description": "Update the navigation property joinedTeams in users",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}"
						}
					}
				},
				{
					"name": "Users Joined Teams List All Channels",
					"value": "Users Joined Teams List All Channels",
					"action": "List allChannels",
					"description": "Get the list of channels either in this team or shared with this team (incoming channels).",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/allChannels"
						}
					}
				},
				{
					"name": "Users Joined Teams Get All Channels",
					"value": "Users Joined Teams Get All Channels",
					"action": "Get allChannels from users",
					"description": "List of channels either hosted in or shared with the team (incoming channels).",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/allChannels/{{$parameter[\"channel-id\"]}}"
						}
					}
				},
				{
					"name": "Users Joined Teams List Channels",
					"value": "Users Joined Teams List Channels",
					"action": "List channels",
					"description": "Retrieve the list of channels in this team.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/channels"
						}
					}
				},
				{
					"name": "Users Joined Teams Create Channels",
					"value": "Users Joined Teams Create Channels",
					"action": "Create channel",
					"description": "Create a new channel in a team, as specified in the request body.  When you create a channel, the maximum length of the channel's `displayName` is 50 characters. This is the name that appears to the user in Microsoft Teams. If you're creating a private channel, you can add a maximum of 200 members.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/channels"
						}
					}
				},
				{
					"name": "Users Joined Teams Delete Channels",
					"value": "Users Joined Teams Delete Channels",
					"action": "Delete navigation property channels for users",
					"description": "Delete navigation property channels for users",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/channels/{{$parameter[\"channel-id\"]}}"
						}
					}
				},
				{
					"name": "Users Joined Teams Get Channels",
					"value": "Users Joined Teams Get Channels",
					"action": "Get channels from users",
					"description": "The collection of channels and messages associated with the team.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/channels/{{$parameter[\"channel-id\"]}}"
						}
					}
				},
				{
					"name": "Users Joined Teams Update Channels",
					"value": "Users Joined Teams Update Channels",
					"action": "Update the navigation property channels in users",
					"description": "Update the navigation property channels in users",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/channels/{{$parameter[\"channel-id\"]}}"
						}
					}
				},
				{
					"name": "Users Joined Teams Channels Get Files Folder",
					"value": "Users Joined Teams Channels Get Files Folder",
					"action": "Get filesFolder",
					"description": "Get the metadata for the location where the files of a channel are stored. ",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/channels/{{$parameter[\"channel-id\"]}}/filesFolder"
						}
					}
				},
				{
					"name": "Users Joined Teams Channels Get Files Folder Content",
					"value": "Users Joined Teams Channels Get Files Folder Content",
					"action": "Get content for the navigation property filesFolder from users",
					"description": "The content stream, if the item represents a file.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/channels/{{$parameter[\"channel-id\"]}}/filesFolder/content"
						}
					}
				},
				{
					"name": "Users Joined Teams Channels Update Files Folder Content",
					"value": "Users Joined Teams Channels Update Files Folder Content",
					"action": "Update content for the navigation property filesFolder in users",
					"description": "The content stream, if the item represents a file.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/channels/{{$parameter[\"channel-id\"]}}/filesFolder/content"
						}
					}
				},
				{
					"name": "Users Joined Teams Channels List Members",
					"value": "Users Joined Teams Channels List Members",
					"action": "List members of a channel",
					"description": "Retrieve a list of conversationMembers from a channel. This method supports federation. Only a user who is a member of the shared channel can retrieve the channel member list.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/channels/{{$parameter[\"channel-id\"]}}/members"
						}
					}
				},
				{
					"name": "Users Joined Teams Channels Create Members",
					"value": "Users Joined Teams Channels Create Members",
					"action": "Add conversationMember",
					"description": "Add a conversationMember to a channel.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/channels/{{$parameter[\"channel-id\"]}}/members"
						}
					}
				},
				{
					"name": "Users Joined Teams Channels Delete Members",
					"value": "Users Joined Teams Channels Delete Members",
					"action": "Delete navigation property members for users",
					"description": "Delete navigation property members for users",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/channels/{{$parameter[\"channel-id\"]}}/members/{{$parameter[\"conversationMember-id\"]}}"
						}
					}
				},
				{
					"name": "Users Joined Teams Channels Get Members",
					"value": "Users Joined Teams Channels Get Members",
					"action": "Get members from users",
					"description": "A collection of membership records associated with the channel.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/channels/{{$parameter[\"channel-id\"]}}/members/{{$parameter[\"conversationMember-id\"]}}"
						}
					}
				},
				{
					"name": "Users Joined Teams Channels Update Members",
					"value": "Users Joined Teams Channels Update Members",
					"action": "Update the navigation property members in users",
					"description": "Update the navigation property members in users",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/channels/{{$parameter[\"channel-id\"]}}/members/{{$parameter[\"conversationMember-id\"]}}"
						}
					}
				},
				{
					"name": "Users Joined Teams Channels List Messages",
					"value": "Users Joined Teams Channels List Messages",
					"action": "List channel messages",
					"description": "Retrieve the list of messages (without the replies) in a channel of a team.  To get the replies for a message, call the list message replies or the get message reply API.  This method supports federation. To list channel messages in application context, the request must be made from the tenant that the channel owner belongs to (represented by the **tenantId** property on the channel).",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/channels/{{$parameter[\"channel-id\"]}}/messages"
						}
					}
				},
				{
					"name": "Users Joined Teams Channels Create Messages",
					"value": "Users Joined Teams Channels Create Messages",
					"action": "Send chatMessage in a channel or a chat",
					"description": "Send a new chatMessage in the specified channel or a chat.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/channels/{{$parameter[\"channel-id\"]}}/messages"
						}
					}
				},
				{
					"name": "Users Joined Teams Channels Delete Messages",
					"value": "Users Joined Teams Channels Delete Messages",
					"action": "Delete navigation property messages for users",
					"description": "Delete navigation property messages for users",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/channels/{{$parameter[\"channel-id\"]}}/messages/{{$parameter[\"chatMessage-id\"]}}"
						}
					}
				},
				{
					"name": "Users Joined Teams Channels Get Messages",
					"value": "Users Joined Teams Channels Get Messages",
					"action": "Get messages from users",
					"description": "A collection of all the messages in the channel. A navigation property. Nullable.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/channels/{{$parameter[\"channel-id\"]}}/messages/{{$parameter[\"chatMessage-id\"]}}"
						}
					}
				},
				{
					"name": "Users Joined Teams Channels Update Messages",
					"value": "Users Joined Teams Channels Update Messages",
					"action": "Update the navigation property messages in users",
					"description": "Update the navigation property messages in users",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/channels/{{$parameter[\"channel-id\"]}}/messages/{{$parameter[\"chatMessage-id\"]}}"
						}
					}
				},
				{
					"name": "Users Joined Teams Channels Messages List Hosted Contents",
					"value": "Users Joined Teams Channels Messages List Hosted Contents",
					"action": "List hostedContents",
					"description": "Retrieve the list of chatMessageHostedContent objects from a message. This API only lists the hosted content objects. To get the content bytes, see get chatmessage hosted content",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/channels/{{$parameter[\"channel-id\"]}}/messages/{{$parameter[\"chatMessage-id\"]}}/hostedContents"
						}
					}
				},
				{
					"name": "Users Joined Teams Channels Messages Create Hosted Contents",
					"value": "Users Joined Teams Channels Messages Create Hosted Contents",
					"action": "Create new navigation property to hostedContents for users",
					"description": "Create new navigation property to hostedContents for users",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/channels/{{$parameter[\"channel-id\"]}}/messages/{{$parameter[\"chatMessage-id\"]}}/hostedContents"
						}
					}
				},
				{
					"name": "Users Joined Teams Channels Messages Delete Hosted Contents",
					"value": "Users Joined Teams Channels Messages Delete Hosted Contents",
					"action": "Delete navigation property hostedContents for users",
					"description": "Delete navigation property hostedContents for users",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/channels/{{$parameter[\"channel-id\"]}}/messages/{{$parameter[\"chatMessage-id\"]}}/hostedContents/{{$parameter[\"chatMessageHostedContent-id\"]}}"
						}
					}
				},
				{
					"name": "Users Joined Teams Channels Messages Get Hosted Contents",
					"value": "Users Joined Teams Channels Messages Get Hosted Contents",
					"action": "Get hostedContents from users",
					"description": "Content in a message hosted by Microsoft Teams - for example, images or code snippets.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/channels/{{$parameter[\"channel-id\"]}}/messages/{{$parameter[\"chatMessage-id\"]}}/hostedContents/{{$parameter[\"chatMessageHostedContent-id\"]}}"
						}
					}
				},
				{
					"name": "Users Joined Teams Channels Messages Update Hosted Contents",
					"value": "Users Joined Teams Channels Messages Update Hosted Contents",
					"action": "Update the navigation property hostedContents in users",
					"description": "Update the navigation property hostedContents in users",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/channels/{{$parameter[\"channel-id\"]}}/messages/{{$parameter[\"chatMessage-id\"]}}/hostedContents/{{$parameter[\"chatMessageHostedContent-id\"]}}"
						}
					}
				},
				{
					"name": "Users Joined Teams Channels Messages List Replies",
					"value": "Users Joined Teams Channels Messages List Replies",
					"action": "List replies",
					"description": "List all the replies to a message in a channel of a team. This method lists only the replies of the specified message, if any. To get the message itself, simply call get channel message.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/channels/{{$parameter[\"channel-id\"]}}/messages/{{$parameter[\"chatMessage-id\"]}}/replies"
						}
					}
				},
				{
					"name": "Users Joined Teams Channels Messages Create Replies",
					"value": "Users Joined Teams Channels Messages Create Replies",
					"action": "Send replies to a message in a channel",
					"description": "Send a new reply to a chatMessage in a specified channel.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/channels/{{$parameter[\"channel-id\"]}}/messages/{{$parameter[\"chatMessage-id\"]}}/replies"
						}
					}
				},
				{
					"name": "Users Joined Teams Channels Messages Delete Replies",
					"value": "Users Joined Teams Channels Messages Delete Replies",
					"action": "Delete navigation property replies for users",
					"description": "Delete navigation property replies for users",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/channels/{{$parameter[\"channel-id\"]}}/messages/{{$parameter[\"chatMessage-id\"]}}/replies/{{$parameter[\"chatMessage-id1\"]}}"
						}
					}
				},
				{
					"name": "Users Joined Teams Channels Messages Get Replies",
					"value": "Users Joined Teams Channels Messages Get Replies",
					"action": "Get replies from users",
					"description": "Replies for a specified message. Supports $expand for channel messages.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/channels/{{$parameter[\"channel-id\"]}}/messages/{{$parameter[\"chatMessage-id\"]}}/replies/{{$parameter[\"chatMessage-id1\"]}}"
						}
					}
				},
				{
					"name": "Users Joined Teams Channels Messages Update Replies",
					"value": "Users Joined Teams Channels Messages Update Replies",
					"action": "Update the navigation property replies in users",
					"description": "Update the navigation property replies in users",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/channels/{{$parameter[\"channel-id\"]}}/messages/{{$parameter[\"chatMessage-id\"]}}/replies/{{$parameter[\"chatMessage-id1\"]}}"
						}
					}
				},
				{
					"name": "Users Joined Teams Channels Messages Replies List Hosted Contents",
					"value": "Users Joined Teams Channels Messages Replies List Hosted Contents",
					"action": "List hostedContents",
					"description": "Retrieve the list of chatMessageHostedContent objects from a message. This API only lists the hosted content objects. To get the content bytes, see get chatmessage hosted content",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/channels/{{$parameter[\"channel-id\"]}}/messages/{{$parameter[\"chatMessage-id\"]}}/replies/{{$parameter[\"chatMessage-id1\"]}}/hostedContents"
						}
					}
				},
				{
					"name": "Users Joined Teams Channels Messages Replies Create Hosted Contents",
					"value": "Users Joined Teams Channels Messages Replies Create Hosted Contents",
					"action": "Create new navigation property to hostedContents for users",
					"description": "Create new navigation property to hostedContents for users",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/channels/{{$parameter[\"channel-id\"]}}/messages/{{$parameter[\"chatMessage-id\"]}}/replies/{{$parameter[\"chatMessage-id1\"]}}/hostedContents"
						}
					}
				},
				{
					"name": "Users Joined Teams Channels Messages Replies Delete Hosted Contents",
					"value": "Users Joined Teams Channels Messages Replies Delete Hosted Contents",
					"action": "Delete navigation property hostedContents for users",
					"description": "Delete navigation property hostedContents for users",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/channels/{{$parameter[\"channel-id\"]}}/messages/{{$parameter[\"chatMessage-id\"]}}/replies/{{$parameter[\"chatMessage-id1\"]}}/hostedContents/{{$parameter[\"chatMessageHostedContent-id\"]}}"
						}
					}
				},
				{
					"name": "Users Joined Teams Channels Messages Replies Get Hosted Contents",
					"value": "Users Joined Teams Channels Messages Replies Get Hosted Contents",
					"action": "Get hostedContents from users",
					"description": "Content in a message hosted by Microsoft Teams - for example, images or code snippets.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/channels/{{$parameter[\"channel-id\"]}}/messages/{{$parameter[\"chatMessage-id\"]}}/replies/{{$parameter[\"chatMessage-id1\"]}}/hostedContents/{{$parameter[\"chatMessageHostedContent-id\"]}}"
						}
					}
				},
				{
					"name": "Users Joined Teams Channels Messages Replies Update Hosted Contents",
					"value": "Users Joined Teams Channels Messages Replies Update Hosted Contents",
					"action": "Update the navigation property hostedContents in users",
					"description": "Update the navigation property hostedContents in users",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/channels/{{$parameter[\"channel-id\"]}}/messages/{{$parameter[\"chatMessage-id\"]}}/replies/{{$parameter[\"chatMessage-id1\"]}}/hostedContents/{{$parameter[\"chatMessageHostedContent-id\"]}}"
						}
					}
				},
				{
					"name": "Users Joined Teams Channels List Shared With Teams",
					"value": "Users Joined Teams Channels List Shared With Teams",
					"action": "List sharedWithChannelTeamInfo",
					"description": "Get the list of teams that has been shared a specified channel. This operation is allowed only for channels with a **membershipType** value of `shared`.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/channels/{{$parameter[\"channel-id\"]}}/sharedWithTeams"
						}
					}
				},
				{
					"name": "Users Joined Teams Channels Create Shared With Teams",
					"value": "Users Joined Teams Channels Create Shared With Teams",
					"action": "Create new navigation property to sharedWithTeams for users",
					"description": "Create new navigation property to sharedWithTeams for users",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/channels/{{$parameter[\"channel-id\"]}}/sharedWithTeams"
						}
					}
				},
				{
					"name": "Users Joined Teams Channels Delete Shared With Teams",
					"value": "Users Joined Teams Channels Delete Shared With Teams",
					"action": "Delete navigation property sharedWithTeams for users",
					"description": "Delete navigation property sharedWithTeams for users",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/channels/{{$parameter[\"channel-id\"]}}/sharedWithTeams/{{$parameter[\"sharedWithChannelTeamInfo-id\"]}}"
						}
					}
				},
				{
					"name": "Users Joined Teams Channels Get Shared With Teams",
					"value": "Users Joined Teams Channels Get Shared With Teams",
					"action": "Get sharedWithTeams from users",
					"description": "A collection of teams with which a channel is shared.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/channels/{{$parameter[\"channel-id\"]}}/sharedWithTeams/{{$parameter[\"sharedWithChannelTeamInfo-id\"]}}"
						}
					}
				},
				{
					"name": "Users Joined Teams Channels Update Shared With Teams",
					"value": "Users Joined Teams Channels Update Shared With Teams",
					"action": "Update the navigation property sharedWithTeams in users",
					"description": "Update the navigation property sharedWithTeams in users",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/channels/{{$parameter[\"channel-id\"]}}/sharedWithTeams/{{$parameter[\"sharedWithChannelTeamInfo-id\"]}}"
						}
					}
				},
				{
					"name": "Users Joined Teams Channels Shared With Teams List Allowed Members",
					"value": "Users Joined Teams Channels Shared With Teams List Allowed Members",
					"action": "List allowedMembers",
					"description": "Get the list of conversationMembers who can access a shared channel. This method does not return the following conversationMembers from the team:\n- Users with `Guest` role\n- Users who are externally authenticated in the tenant",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/channels/{{$parameter[\"channel-id\"]}}/sharedWithTeams/{{$parameter[\"sharedWithChannelTeamInfo-id\"]}}/allowedMembers"
						}
					}
				},
				{
					"name": "Users Joined Teams Channels Shared With Teams Get Allowed Members",
					"value": "Users Joined Teams Channels Shared With Teams Get Allowed Members",
					"action": "Get allowedMembers from users",
					"description": "A collection of team members who have access to the shared channel.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/channels/{{$parameter[\"channel-id\"]}}/sharedWithTeams/{{$parameter[\"sharedWithChannelTeamInfo-id\"]}}/allowedMembers/{{$parameter[\"conversationMember-id\"]}}"
						}
					}
				},
				{
					"name": "Users Joined Teams Channels List Tabs",
					"value": "Users Joined Teams Channels List Tabs",
					"action": "List tabs in channel",
					"description": "Retrieve the list of tabs in the specified channel within a team. ",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/channels/{{$parameter[\"channel-id\"]}}/tabs"
						}
					}
				},
				{
					"name": "Users Joined Teams Channels Create Tabs",
					"value": "Users Joined Teams Channels Create Tabs",
					"action": "Create new navigation property to tabs for users",
					"description": "Create new navigation property to tabs for users",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/channels/{{$parameter[\"channel-id\"]}}/tabs"
						}
					}
				},
				{
					"name": "Users Joined Teams Channels Delete Tabs",
					"value": "Users Joined Teams Channels Delete Tabs",
					"action": "Delete navigation property tabs for users",
					"description": "Delete navigation property tabs for users",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/channels/{{$parameter[\"channel-id\"]}}/tabs/{{$parameter[\"teamsTab-id\"]}}"
						}
					}
				},
				{
					"name": "Users Joined Teams Channels Get Tabs",
					"value": "Users Joined Teams Channels Get Tabs",
					"action": "Get tabs from users",
					"description": "A collection of all the tabs in the channel. A navigation property.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/channels/{{$parameter[\"channel-id\"]}}/tabs/{{$parameter[\"teamsTab-id\"]}}"
						}
					}
				},
				{
					"name": "Users Joined Teams Channels Update Tabs",
					"value": "Users Joined Teams Channels Update Tabs",
					"action": "Update the navigation property tabs in users",
					"description": "Update the navigation property tabs in users",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/channels/{{$parameter[\"channel-id\"]}}/tabs/{{$parameter[\"teamsTab-id\"]}}"
						}
					}
				},
				{
					"name": "Users Joined Teams Channels Tabs Get Teams App",
					"value": "Users Joined Teams Channels Tabs Get Teams App",
					"action": "Get teamsApp from users",
					"description": "The application that is linked to the tab. This cannot be changed after tab creation.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/channels/{{$parameter[\"channel-id\"]}}/tabs/{{$parameter[\"teamsTab-id\"]}}/teamsApp"
						}
					}
				},
				{
					"name": "Users Joined Teams Get Group",
					"value": "Users Joined Teams Get Group",
					"action": "Get group from users",
					"description": "Get group from users",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/group"
						}
					}
				},
				{
					"name": "Users Joined Teams List Incoming Channels",
					"value": "Users Joined Teams List Incoming Channels",
					"action": "List incomingChannels",
					"description": "Get the list of incoming channels (channels shared with a team).",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/incomingChannels"
						}
					}
				},
				{
					"name": "Users Joined Teams Get Incoming Channels",
					"value": "Users Joined Teams Get Incoming Channels",
					"action": "Get incomingChannels from users",
					"description": "List of channels shared with the team.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/incomingChannels/{{$parameter[\"channel-id\"]}}"
						}
					}
				},
				{
					"name": "Users Joined Teams List Installed Apps",
					"value": "Users Joined Teams List Installed Apps",
					"action": "List apps in team",
					"description": "Retrieve a list of apps installed in the specified team.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/installedApps"
						}
					}
				},
				{
					"name": "Users Joined Teams Create Installed Apps",
					"value": "Users Joined Teams Create Installed Apps",
					"action": "Add app to team",
					"description": "Install an app to the specified team.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/installedApps"
						}
					}
				},
				{
					"name": "Users Joined Teams Delete Installed Apps",
					"value": "Users Joined Teams Delete Installed Apps",
					"action": "Delete navigation property installedApps for users",
					"description": "Delete navigation property installedApps for users",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/installedApps/{{$parameter[\"teamsAppInstallation-id\"]}}"
						}
					}
				},
				{
					"name": "Users Joined Teams Get Installed Apps",
					"value": "Users Joined Teams Get Installed Apps",
					"action": "Get installedApps from users",
					"description": "The apps installed in this team.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/installedApps/{{$parameter[\"teamsAppInstallation-id\"]}}"
						}
					}
				},
				{
					"name": "Users Joined Teams Update Installed Apps",
					"value": "Users Joined Teams Update Installed Apps",
					"action": "Update the navigation property installedApps in users",
					"description": "Update the navigation property installedApps in users",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/installedApps/{{$parameter[\"teamsAppInstallation-id\"]}}"
						}
					}
				},
				{
					"name": "Users Joined Teams Installed Apps Get Teams App",
					"value": "Users Joined Teams Installed Apps Get Teams App",
					"action": "Get teamsApp from users",
					"description": "The app that is installed.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/installedApps/{{$parameter[\"teamsAppInstallation-id\"]}}/teamsApp"
						}
					}
				},
				{
					"name": "Users Joined Teams Installed Apps Get Teams App Definition",
					"value": "Users Joined Teams Installed Apps Get Teams App Definition",
					"action": "Get teamsAppDefinition from users",
					"description": "The details of this version of the app.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/installedApps/{{$parameter[\"teamsAppInstallation-id\"]}}/teamsAppDefinition"
						}
					}
				},
				{
					"name": "Users Joined Teams List Members",
					"value": "Users Joined Teams List Members",
					"action": "List members of team",
					"description": "Get the conversationMember collection of a team.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/members"
						}
					}
				},
				{
					"name": "Users Joined Teams Create Members",
					"value": "Users Joined Teams Create Members",
					"action": "Add member to team",
					"description": "Add a new conversationMember to a team.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/members"
						}
					}
				},
				{
					"name": "Users Joined Teams Delete Members",
					"value": "Users Joined Teams Delete Members",
					"action": "Delete navigation property members for users",
					"description": "Delete navigation property members for users",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/members/{{$parameter[\"conversationMember-id\"]}}"
						}
					}
				},
				{
					"name": "Users Joined Teams Get Members",
					"value": "Users Joined Teams Get Members",
					"action": "Get members from users",
					"description": "Members and owners of the team.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/members/{{$parameter[\"conversationMember-id\"]}}"
						}
					}
				},
				{
					"name": "Users Joined Teams Update Members",
					"value": "Users Joined Teams Update Members",
					"action": "Update the navigation property members in users",
					"description": "Update the navigation property members in users",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/members/{{$parameter[\"conversationMember-id\"]}}"
						}
					}
				},
				{
					"name": "Users Joined Teams List Operations",
					"value": "Users Joined Teams List Operations",
					"action": "Get operations from users",
					"description": "The async operations that ran or are running on this team.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/operations"
						}
					}
				},
				{
					"name": "Users Joined Teams Create Operations",
					"value": "Users Joined Teams Create Operations",
					"action": "Create new navigation property to operations for users",
					"description": "Create new navigation property to operations for users",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/operations"
						}
					}
				},
				{
					"name": "Users Joined Teams Delete Operations",
					"value": "Users Joined Teams Delete Operations",
					"action": "Delete navigation property operations for users",
					"description": "Delete navigation property operations for users",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/operations/{{$parameter[\"teamsAsyncOperation-id\"]}}"
						}
					}
				},
				{
					"name": "Users Joined Teams Get Operations",
					"value": "Users Joined Teams Get Operations",
					"action": "Get operations from users",
					"description": "The async operations that ran or are running on this team.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/operations/{{$parameter[\"teamsAsyncOperation-id\"]}}"
						}
					}
				},
				{
					"name": "Users Joined Teams Update Operations",
					"value": "Users Joined Teams Update Operations",
					"action": "Update the navigation property operations in users",
					"description": "Update the navigation property operations in users",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/operations/{{$parameter[\"teamsAsyncOperation-id\"]}}"
						}
					}
				},
				{
					"name": "Users Joined Teams Delete Photo",
					"value": "Users Joined Teams Delete Photo",
					"action": "Delete navigation property photo for users",
					"description": "Delete navigation property photo for users",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/photo"
						}
					}
				},
				{
					"name": "Users Joined Teams Get Photo",
					"value": "Users Joined Teams Get Photo",
					"action": "Get photo from users",
					"description": "The profile photo for the team.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/photo"
						}
					}
				},
				{
					"name": "Users Joined Teams Update Photo",
					"value": "Users Joined Teams Update Photo",
					"action": "Update the navigation property photo in users",
					"description": "Update the navigation property photo in users",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/photo"
						}
					}
				},
				{
					"name": "Users Joined Teams Get Photo Content",
					"value": "Users Joined Teams Get Photo Content",
					"action": "Get media content for the navigation property photo from users",
					"description": "Get media content for the navigation property photo from users",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/photo/$value"
						}
					}
				},
				{
					"name": "Users Joined Teams Update Photo Content",
					"value": "Users Joined Teams Update Photo Content",
					"action": "Update media content for the navigation property photo in users",
					"description": "Update media content for the navigation property photo in users",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/photo/$value"
						}
					}
				},
				{
					"name": "Users Joined Teams Delete Primary Channel",
					"value": "Users Joined Teams Delete Primary Channel",
					"action": "Delete navigation property primaryChannel for users",
					"description": "Delete navigation property primaryChannel for users",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/primaryChannel"
						}
					}
				},
				{
					"name": "Users Joined Teams Get Primary Channel",
					"value": "Users Joined Teams Get Primary Channel",
					"action": "Get primaryChannel",
					"description": "Get the default channel, **General**, of a team.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/primaryChannel"
						}
					}
				},
				{
					"name": "Users Joined Teams Update Primary Channel",
					"value": "Users Joined Teams Update Primary Channel",
					"action": "Update the navigation property primaryChannel in users",
					"description": "Update the navigation property primaryChannel in users",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/primaryChannel"
						}
					}
				},
				{
					"name": "Users Joined Teams Primary Channel Get Files Folder",
					"value": "Users Joined Teams Primary Channel Get Files Folder",
					"action": "Get filesFolder",
					"description": "Get the metadata for the location where the files of a channel are stored. ",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/primaryChannel/filesFolder"
						}
					}
				},
				{
					"name": "Users Joined Teams Primary Channel Get Files Folder Content",
					"value": "Users Joined Teams Primary Channel Get Files Folder Content",
					"action": "Get content for the navigation property filesFolder from users",
					"description": "The content stream, if the item represents a file.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/primaryChannel/filesFolder/content"
						}
					}
				},
				{
					"name": "Users Joined Teams Primary Channel Update Files Folder Content",
					"value": "Users Joined Teams Primary Channel Update Files Folder Content",
					"action": "Update content for the navigation property filesFolder in users",
					"description": "The content stream, if the item represents a file.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/primaryChannel/filesFolder/content"
						}
					}
				},
				{
					"name": "Users Joined Teams Primary Channel List Members",
					"value": "Users Joined Teams Primary Channel List Members",
					"action": "List members of a channel",
					"description": "Retrieve a list of conversationMembers from a channel. This method supports federation. Only a user who is a member of the shared channel can retrieve the channel member list.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/primaryChannel/members"
						}
					}
				},
				{
					"name": "Users Joined Teams Primary Channel Create Members",
					"value": "Users Joined Teams Primary Channel Create Members",
					"action": "Add conversationMember",
					"description": "Add a conversationMember to a channel.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/primaryChannel/members"
						}
					}
				},
				{
					"name": "Users Joined Teams Primary Channel Delete Members",
					"value": "Users Joined Teams Primary Channel Delete Members",
					"action": "Delete navigation property members for users",
					"description": "Delete navigation property members for users",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/primaryChannel/members/{{$parameter[\"conversationMember-id\"]}}"
						}
					}
				},
				{
					"name": "Users Joined Teams Primary Channel Get Members",
					"value": "Users Joined Teams Primary Channel Get Members",
					"action": "Get members from users",
					"description": "A collection of membership records associated with the channel.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/primaryChannel/members/{{$parameter[\"conversationMember-id\"]}}"
						}
					}
				},
				{
					"name": "Users Joined Teams Primary Channel Update Members",
					"value": "Users Joined Teams Primary Channel Update Members",
					"action": "Update the navigation property members in users",
					"description": "Update the navigation property members in users",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/primaryChannel/members/{{$parameter[\"conversationMember-id\"]}}"
						}
					}
				},
				{
					"name": "Users Joined Teams Primary Channel List Messages",
					"value": "Users Joined Teams Primary Channel List Messages",
					"action": "List channel messages",
					"description": "Retrieve the list of messages (without the replies) in a channel of a team.  To get the replies for a message, call the list message replies or the get message reply API.  This method supports federation. To list channel messages in application context, the request must be made from the tenant that the channel owner belongs to (represented by the **tenantId** property on the channel).",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/primaryChannel/messages"
						}
					}
				},
				{
					"name": "Users Joined Teams Primary Channel Create Messages",
					"value": "Users Joined Teams Primary Channel Create Messages",
					"action": "Send chatMessage in a channel or a chat",
					"description": "Send a new chatMessage in the specified channel or a chat.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/primaryChannel/messages"
						}
					}
				},
				{
					"name": "Users Joined Teams Primary Channel Delete Messages",
					"value": "Users Joined Teams Primary Channel Delete Messages",
					"action": "Delete navigation property messages for users",
					"description": "Delete navigation property messages for users",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/primaryChannel/messages/{{$parameter[\"chatMessage-id\"]}}"
						}
					}
				},
				{
					"name": "Users Joined Teams Primary Channel Get Messages",
					"value": "Users Joined Teams Primary Channel Get Messages",
					"action": "Get messages from users",
					"description": "A collection of all the messages in the channel. A navigation property. Nullable.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/primaryChannel/messages/{{$parameter[\"chatMessage-id\"]}}"
						}
					}
				},
				{
					"name": "Users Joined Teams Primary Channel Update Messages",
					"value": "Users Joined Teams Primary Channel Update Messages",
					"action": "Update the navigation property messages in users",
					"description": "Update the navigation property messages in users",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/primaryChannel/messages/{{$parameter[\"chatMessage-id\"]}}"
						}
					}
				},
				{
					"name": "Users Joined Teams Primary Channel Messages List Hosted Contents",
					"value": "Users Joined Teams Primary Channel Messages List Hosted Contents",
					"action": "List hostedContents",
					"description": "Retrieve the list of chatMessageHostedContent objects from a message. This API only lists the hosted content objects. To get the content bytes, see get chatmessage hosted content",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/primaryChannel/messages/{{$parameter[\"chatMessage-id\"]}}/hostedContents"
						}
					}
				},
				{
					"name": "Users Joined Teams Primary Channel Messages Create Hosted Contents",
					"value": "Users Joined Teams Primary Channel Messages Create Hosted Contents",
					"action": "Create new navigation property to hostedContents for users",
					"description": "Create new navigation property to hostedContents for users",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/primaryChannel/messages/{{$parameter[\"chatMessage-id\"]}}/hostedContents"
						}
					}
				},
				{
					"name": "Users Joined Teams Primary Channel Messages Delete Hosted Contents",
					"value": "Users Joined Teams Primary Channel Messages Delete Hosted Contents",
					"action": "Delete navigation property hostedContents for users",
					"description": "Delete navigation property hostedContents for users",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/primaryChannel/messages/{{$parameter[\"chatMessage-id\"]}}/hostedContents/{{$parameter[\"chatMessageHostedContent-id\"]}}"
						}
					}
				},
				{
					"name": "Users Joined Teams Primary Channel Messages Get Hosted Contents",
					"value": "Users Joined Teams Primary Channel Messages Get Hosted Contents",
					"action": "Get hostedContents from users",
					"description": "Content in a message hosted by Microsoft Teams - for example, images or code snippets.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/primaryChannel/messages/{{$parameter[\"chatMessage-id\"]}}/hostedContents/{{$parameter[\"chatMessageHostedContent-id\"]}}"
						}
					}
				},
				{
					"name": "Users Joined Teams Primary Channel Messages Update Hosted Contents",
					"value": "Users Joined Teams Primary Channel Messages Update Hosted Contents",
					"action": "Update the navigation property hostedContents in users",
					"description": "Update the navigation property hostedContents in users",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/primaryChannel/messages/{{$parameter[\"chatMessage-id\"]}}/hostedContents/{{$parameter[\"chatMessageHostedContent-id\"]}}"
						}
					}
				},
				{
					"name": "Users Joined Teams Primary Channel Messages List Replies",
					"value": "Users Joined Teams Primary Channel Messages List Replies",
					"action": "List replies",
					"description": "List all the replies to a message in a channel of a team. This method lists only the replies of the specified message, if any. To get the message itself, simply call get channel message.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/primaryChannel/messages/{{$parameter[\"chatMessage-id\"]}}/replies"
						}
					}
				},
				{
					"name": "Users Joined Teams Primary Channel Messages Create Replies",
					"value": "Users Joined Teams Primary Channel Messages Create Replies",
					"action": "Send replies to a message in a channel",
					"description": "Send a new reply to a chatMessage in a specified channel.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/primaryChannel/messages/{{$parameter[\"chatMessage-id\"]}}/replies"
						}
					}
				},
				{
					"name": "Users Joined Teams Primary Channel Messages Delete Replies",
					"value": "Users Joined Teams Primary Channel Messages Delete Replies",
					"action": "Delete navigation property replies for users",
					"description": "Delete navigation property replies for users",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/primaryChannel/messages/{{$parameter[\"chatMessage-id\"]}}/replies/{{$parameter[\"chatMessage-id1\"]}}"
						}
					}
				},
				{
					"name": "Users Joined Teams Primary Channel Messages Get Replies",
					"value": "Users Joined Teams Primary Channel Messages Get Replies",
					"action": "Get replies from users",
					"description": "Replies for a specified message. Supports $expand for channel messages.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/primaryChannel/messages/{{$parameter[\"chatMessage-id\"]}}/replies/{{$parameter[\"chatMessage-id1\"]}}"
						}
					}
				},
				{
					"name": "Users Joined Teams Primary Channel Messages Update Replies",
					"value": "Users Joined Teams Primary Channel Messages Update Replies",
					"action": "Update the navigation property replies in users",
					"description": "Update the navigation property replies in users",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/primaryChannel/messages/{{$parameter[\"chatMessage-id\"]}}/replies/{{$parameter[\"chatMessage-id1\"]}}"
						}
					}
				},
				{
					"name": "Users Joined Teams Primary Channel Messages Replies List Hosted Contents",
					"value": "Users Joined Teams Primary Channel Messages Replies List Hosted Contents",
					"action": "List hostedContents",
					"description": "Retrieve the list of chatMessageHostedContent objects from a message. This API only lists the hosted content objects. To get the content bytes, see get chatmessage hosted content",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/primaryChannel/messages/{{$parameter[\"chatMessage-id\"]}}/replies/{{$parameter[\"chatMessage-id1\"]}}/hostedContents"
						}
					}
				},
				{
					"name": "Users Joined Teams Primary Channel Messages Replies Create Hosted Contents",
					"value": "Users Joined Teams Primary Channel Messages Replies Create Hosted Contents",
					"action": "Create new navigation property to hostedContents for users",
					"description": "Create new navigation property to hostedContents for users",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/primaryChannel/messages/{{$parameter[\"chatMessage-id\"]}}/replies/{{$parameter[\"chatMessage-id1\"]}}/hostedContents"
						}
					}
				},
				{
					"name": "Users Joined Teams Primary Channel Messages Replies Delete Hosted Contents",
					"value": "Users Joined Teams Primary Channel Messages Replies Delete Hosted Contents",
					"action": "Delete navigation property hostedContents for users",
					"description": "Delete navigation property hostedContents for users",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/primaryChannel/messages/{{$parameter[\"chatMessage-id\"]}}/replies/{{$parameter[\"chatMessage-id1\"]}}/hostedContents/{{$parameter[\"chatMessageHostedContent-id\"]}}"
						}
					}
				},
				{
					"name": "Users Joined Teams Primary Channel Messages Replies Get Hosted Contents",
					"value": "Users Joined Teams Primary Channel Messages Replies Get Hosted Contents",
					"action": "Get hostedContents from users",
					"description": "Content in a message hosted by Microsoft Teams - for example, images or code snippets.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/primaryChannel/messages/{{$parameter[\"chatMessage-id\"]}}/replies/{{$parameter[\"chatMessage-id1\"]}}/hostedContents/{{$parameter[\"chatMessageHostedContent-id\"]}}"
						}
					}
				},
				{
					"name": "Users Joined Teams Primary Channel Messages Replies Update Hosted Contents",
					"value": "Users Joined Teams Primary Channel Messages Replies Update Hosted Contents",
					"action": "Update the navigation property hostedContents in users",
					"description": "Update the navigation property hostedContents in users",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/primaryChannel/messages/{{$parameter[\"chatMessage-id\"]}}/replies/{{$parameter[\"chatMessage-id1\"]}}/hostedContents/{{$parameter[\"chatMessageHostedContent-id\"]}}"
						}
					}
				},
				{
					"name": "Users Joined Teams Primary Channel List Shared With Teams",
					"value": "Users Joined Teams Primary Channel List Shared With Teams",
					"action": "List sharedWithChannelTeamInfo",
					"description": "Get the list of teams that has been shared a specified channel. This operation is allowed only for channels with a **membershipType** value of `shared`.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/primaryChannel/sharedWithTeams"
						}
					}
				},
				{
					"name": "Users Joined Teams Primary Channel Create Shared With Teams",
					"value": "Users Joined Teams Primary Channel Create Shared With Teams",
					"action": "Create new navigation property to sharedWithTeams for users",
					"description": "Create new navigation property to sharedWithTeams for users",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/primaryChannel/sharedWithTeams"
						}
					}
				},
				{
					"name": "Users Joined Teams Primary Channel Delete Shared With Teams",
					"value": "Users Joined Teams Primary Channel Delete Shared With Teams",
					"action": "Delete navigation property sharedWithTeams for users",
					"description": "Delete navigation property sharedWithTeams for users",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/primaryChannel/sharedWithTeams/{{$parameter[\"sharedWithChannelTeamInfo-id\"]}}"
						}
					}
				},
				{
					"name": "Users Joined Teams Primary Channel Get Shared With Teams",
					"value": "Users Joined Teams Primary Channel Get Shared With Teams",
					"action": "Get sharedWithTeams from users",
					"description": "A collection of teams with which a channel is shared.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/primaryChannel/sharedWithTeams/{{$parameter[\"sharedWithChannelTeamInfo-id\"]}}"
						}
					}
				},
				{
					"name": "Users Joined Teams Primary Channel Update Shared With Teams",
					"value": "Users Joined Teams Primary Channel Update Shared With Teams",
					"action": "Update the navigation property sharedWithTeams in users",
					"description": "Update the navigation property sharedWithTeams in users",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/primaryChannel/sharedWithTeams/{{$parameter[\"sharedWithChannelTeamInfo-id\"]}}"
						}
					}
				},
				{
					"name": "Users Joined Teams Primary Channel Shared With Teams List Allowed Members",
					"value": "Users Joined Teams Primary Channel Shared With Teams List Allowed Members",
					"action": "List allowedMembers",
					"description": "Get the list of conversationMembers who can access a shared channel. This method does not return the following conversationMembers from the team:\n- Users with `Guest` role\n- Users who are externally authenticated in the tenant",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/primaryChannel/sharedWithTeams/{{$parameter[\"sharedWithChannelTeamInfo-id\"]}}/allowedMembers"
						}
					}
				},
				{
					"name": "Users Joined Teams Primary Channel Shared With Teams Get Allowed Members",
					"value": "Users Joined Teams Primary Channel Shared With Teams Get Allowed Members",
					"action": "Get allowedMembers from users",
					"description": "A collection of team members who have access to the shared channel.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/primaryChannel/sharedWithTeams/{{$parameter[\"sharedWithChannelTeamInfo-id\"]}}/allowedMembers/{{$parameter[\"conversationMember-id\"]}}"
						}
					}
				},
				{
					"name": "Users Joined Teams Primary Channel List Tabs",
					"value": "Users Joined Teams Primary Channel List Tabs",
					"action": "List tabs in channel",
					"description": "Retrieve the list of tabs in the specified channel within a team. ",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/primaryChannel/tabs"
						}
					}
				},
				{
					"name": "Users Joined Teams Primary Channel Create Tabs",
					"value": "Users Joined Teams Primary Channel Create Tabs",
					"action": "Create new navigation property to tabs for users",
					"description": "Create new navigation property to tabs for users",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/primaryChannel/tabs"
						}
					}
				},
				{
					"name": "Users Joined Teams Primary Channel Delete Tabs",
					"value": "Users Joined Teams Primary Channel Delete Tabs",
					"action": "Delete navigation property tabs for users",
					"description": "Delete navigation property tabs for users",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/primaryChannel/tabs/{{$parameter[\"teamsTab-id\"]}}"
						}
					}
				},
				{
					"name": "Users Joined Teams Primary Channel Get Tabs",
					"value": "Users Joined Teams Primary Channel Get Tabs",
					"action": "Get tabs from users",
					"description": "A collection of all the tabs in the channel. A navigation property.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/primaryChannel/tabs/{{$parameter[\"teamsTab-id\"]}}"
						}
					}
				},
				{
					"name": "Users Joined Teams Primary Channel Update Tabs",
					"value": "Users Joined Teams Primary Channel Update Tabs",
					"action": "Update the navigation property tabs in users",
					"description": "Update the navigation property tabs in users",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/primaryChannel/tabs/{{$parameter[\"teamsTab-id\"]}}"
						}
					}
				},
				{
					"name": "Users Joined Teams Primary Channel Tabs Get Teams App",
					"value": "Users Joined Teams Primary Channel Tabs Get Teams App",
					"action": "Get teamsApp from users",
					"description": "The application that is linked to the tab. This cannot be changed after tab creation.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/primaryChannel/tabs/{{$parameter[\"teamsTab-id\"]}}/teamsApp"
						}
					}
				},
				{
					"name": "Users Joined Teams Delete Schedule",
					"value": "Users Joined Teams Delete Schedule",
					"action": "Delete navigation property schedule for users",
					"description": "Delete navigation property schedule for users",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/schedule"
						}
					}
				},
				{
					"name": "Users Joined Teams Get Schedule",
					"value": "Users Joined Teams Get Schedule",
					"action": "Get schedule",
					"description": "Retrieve the properties and relationships of a schedule object. The schedule creation process conforms to the One API guideline for resource based long running operations (RELO).\nWhen clients use the PUT method, if the schedule is provisioned, the operation updates the schedule; otherwise, the operation starts the schedule provisioning process in the background. During schedule provisioning, clients can use the GET method to get the schedule and look at the `provisionStatus` property for the current state of the provisioning. If the provisioning failed, clients can get additional information from the `provisionStatusCode` property. Clients can also inspect the configuration of the schedule.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/schedule"
						}
					}
				},
				{
					"name": "Users Joined Teams Update Schedule",
					"value": "Users Joined Teams Update Schedule",
					"action": "Update the navigation property schedule in users",
					"description": "Update the navigation property schedule in users",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/schedule"
						}
					}
				},
				{
					"name": "Users Joined Teams Schedule List Offer Shift Requests",
					"value": "Users Joined Teams Schedule List Offer Shift Requests",
					"action": "List offerShiftRequest",
					"description": "Retrieve the properties and relationships of all offerShiftRequest objects in a team.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/schedule/offerShiftRequests"
						}
					}
				},
				{
					"name": "Users Joined Teams Schedule Create Offer Shift Requests",
					"value": "Users Joined Teams Schedule Create Offer Shift Requests",
					"action": "Create new navigation property to offerShiftRequests for users",
					"description": "Create new navigation property to offerShiftRequests for users",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/schedule/offerShiftRequests"
						}
					}
				},
				{
					"name": "Users Joined Teams Schedule Delete Offer Shift Requests",
					"value": "Users Joined Teams Schedule Delete Offer Shift Requests",
					"action": "Delete navigation property offerShiftRequests for users",
					"description": "Delete navigation property offerShiftRequests for users",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/schedule/offerShiftRequests/{{$parameter[\"offerShiftRequest-id\"]}}"
						}
					}
				},
				{
					"name": "Users Joined Teams Schedule Get Offer Shift Requests",
					"value": "Users Joined Teams Schedule Get Offer Shift Requests",
					"action": "Get offerShiftRequests from users",
					"description": "Get offerShiftRequests from users",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/schedule/offerShiftRequests/{{$parameter[\"offerShiftRequest-id\"]}}"
						}
					}
				},
				{
					"name": "Users Joined Teams Schedule Update Offer Shift Requests",
					"value": "Users Joined Teams Schedule Update Offer Shift Requests",
					"action": "Update the navigation property offerShiftRequests in users",
					"description": "Update the navigation property offerShiftRequests in users",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/schedule/offerShiftRequests/{{$parameter[\"offerShiftRequest-id\"]}}"
						}
					}
				},
				{
					"name": "Users Joined Teams Schedule List Open Shift Change Requests",
					"value": "Users Joined Teams Schedule List Open Shift Change Requests",
					"action": "List openShiftChangeRequests",
					"description": "Retrieve a list of openShiftChangeRequest objects in a team.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/schedule/openShiftChangeRequests"
						}
					}
				},
				{
					"name": "Users Joined Teams Schedule Create Open Shift Change Requests",
					"value": "Users Joined Teams Schedule Create Open Shift Change Requests",
					"action": "Create openShiftChangeRequest",
					"description": "Create instance of an openShiftChangeRequest object.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/schedule/openShiftChangeRequests"
						}
					}
				},
				{
					"name": "Users Joined Teams Schedule Delete Open Shift Change Requests",
					"value": "Users Joined Teams Schedule Delete Open Shift Change Requests",
					"action": "Delete navigation property openShiftChangeRequests for users",
					"description": "Delete navigation property openShiftChangeRequests for users",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/schedule/openShiftChangeRequests/{{$parameter[\"openShiftChangeRequest-id\"]}}"
						}
					}
				},
				{
					"name": "Users Joined Teams Schedule Get Open Shift Change Requests",
					"value": "Users Joined Teams Schedule Get Open Shift Change Requests",
					"action": "Get openShiftChangeRequests from users",
					"description": "Get openShiftChangeRequests from users",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/schedule/openShiftChangeRequests/{{$parameter[\"openShiftChangeRequest-id\"]}}"
						}
					}
				},
				{
					"name": "Users Joined Teams Schedule Update Open Shift Change Requests",
					"value": "Users Joined Teams Schedule Update Open Shift Change Requests",
					"action": "Update the navigation property openShiftChangeRequests in users",
					"description": "Update the navigation property openShiftChangeRequests in users",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/schedule/openShiftChangeRequests/{{$parameter[\"openShiftChangeRequest-id\"]}}"
						}
					}
				},
				{
					"name": "Users Joined Teams Schedule List Open Shifts",
					"value": "Users Joined Teams Schedule List Open Shifts",
					"action": "List openShifts",
					"description": "List openShift objects in a team.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/schedule/openShifts"
						}
					}
				},
				{
					"name": "Users Joined Teams Schedule Create Open Shifts",
					"value": "Users Joined Teams Schedule Create Open Shifts",
					"action": "Create new navigation property to openShifts for users",
					"description": "Create new navigation property to openShifts for users",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/schedule/openShifts"
						}
					}
				},
				{
					"name": "Users Joined Teams Schedule Delete Open Shifts",
					"value": "Users Joined Teams Schedule Delete Open Shifts",
					"action": "Delete navigation property openShifts for users",
					"description": "Delete navigation property openShifts for users",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/schedule/openShifts/{{$parameter[\"openShift-id\"]}}"
						}
					}
				},
				{
					"name": "Users Joined Teams Schedule Get Open Shifts",
					"value": "Users Joined Teams Schedule Get Open Shifts",
					"action": "Get openShifts from users",
					"description": "Get openShifts from users",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/schedule/openShifts/{{$parameter[\"openShift-id\"]}}"
						}
					}
				},
				{
					"name": "Users Joined Teams Schedule Update Open Shifts",
					"value": "Users Joined Teams Schedule Update Open Shifts",
					"action": "Update the navigation property openShifts in users",
					"description": "Update the navigation property openShifts in users",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/schedule/openShifts/{{$parameter[\"openShift-id\"]}}"
						}
					}
				},
				{
					"name": "Users Joined Teams Schedule List Scheduling Groups",
					"value": "Users Joined Teams Schedule List Scheduling Groups",
					"action": "List scheduleGroups",
					"description": "Get the list of schedulingGroups in this schedule.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/schedule/schedulingGroups"
						}
					}
				},
				{
					"name": "Users Joined Teams Schedule Create Scheduling Groups",
					"value": "Users Joined Teams Schedule Create Scheduling Groups",
					"action": "Create schedulingGroup",
					"description": "Create a new schedulingGroup.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/schedule/schedulingGroups"
						}
					}
				},
				{
					"name": "Users Joined Teams Schedule Delete Scheduling Groups",
					"value": "Users Joined Teams Schedule Delete Scheduling Groups",
					"action": "Delete navigation property schedulingGroups for users",
					"description": "Delete navigation property schedulingGroups for users",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/schedule/schedulingGroups/{{$parameter[\"schedulingGroup-id\"]}}"
						}
					}
				},
				{
					"name": "Users Joined Teams Schedule Get Scheduling Groups",
					"value": "Users Joined Teams Schedule Get Scheduling Groups",
					"action": "Get schedulingGroups from users",
					"description": "The logical grouping of users in the schedule (usually by role).",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/schedule/schedulingGroups/{{$parameter[\"schedulingGroup-id\"]}}"
						}
					}
				},
				{
					"name": "Users Joined Teams Schedule Update Scheduling Groups",
					"value": "Users Joined Teams Schedule Update Scheduling Groups",
					"action": "Update the navigation property schedulingGroups in users",
					"description": "Update the navigation property schedulingGroups in users",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/schedule/schedulingGroups/{{$parameter[\"schedulingGroup-id\"]}}"
						}
					}
				},
				{
					"name": "Users Joined Teams Schedule List Shifts",
					"value": "Users Joined Teams Schedule List Shifts",
					"action": "List shifts",
					"description": "Get the list of shift instances in a schedule.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/schedule/shifts"
						}
					}
				},
				{
					"name": "Users Joined Teams Schedule Create Shifts",
					"value": "Users Joined Teams Schedule Create Shifts",
					"action": "Create shift",
					"description": "Create a new shift instance in a schedule. The duration of a shift cannot be less than 1 minute or longer than 24 hours.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/schedule/shifts"
						}
					}
				},
				{
					"name": "Users Joined Teams Schedule Delete Shifts",
					"value": "Users Joined Teams Schedule Delete Shifts",
					"action": "Delete navigation property shifts for users",
					"description": "Delete navigation property shifts for users",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/schedule/shifts/{{$parameter[\"shift-id\"]}}"
						}
					}
				},
				{
					"name": "Users Joined Teams Schedule Get Shifts",
					"value": "Users Joined Teams Schedule Get Shifts",
					"action": "Get shifts from users",
					"description": "The shifts in the schedule.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/schedule/shifts/{{$parameter[\"shift-id\"]}}"
						}
					}
				},
				{
					"name": "Users Joined Teams Schedule Update Shifts",
					"value": "Users Joined Teams Schedule Update Shifts",
					"action": "Update the navigation property shifts in users",
					"description": "Update the navigation property shifts in users",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/schedule/shifts/{{$parameter[\"shift-id\"]}}"
						}
					}
				},
				{
					"name": "Users Joined Teams Schedule List Swap Shifts Change Requests",
					"value": "Users Joined Teams Schedule List Swap Shifts Change Requests",
					"action": "List swapShiftsChangeRequest",
					"description": "Retrieve a list of swapShiftsChangeRequest objects in the team.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/schedule/swapShiftsChangeRequests"
						}
					}
				},
				{
					"name": "Users Joined Teams Schedule Create Swap Shifts Change Requests",
					"value": "Users Joined Teams Schedule Create Swap Shifts Change Requests",
					"action": "Create swapShiftsChangeRequest",
					"description": "Create an instance of a swapShiftsChangeRequest object.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/schedule/swapShiftsChangeRequests"
						}
					}
				},
				{
					"name": "Users Joined Teams Schedule Delete Swap Shifts Change Requests",
					"value": "Users Joined Teams Schedule Delete Swap Shifts Change Requests",
					"action": "Delete navigation property swapShiftsChangeRequests for users",
					"description": "Delete navigation property swapShiftsChangeRequests for users",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/schedule/swapShiftsChangeRequests/{{$parameter[\"swapShiftsChangeRequest-id\"]}}"
						}
					}
				},
				{
					"name": "Users Joined Teams Schedule Get Swap Shifts Change Requests",
					"value": "Users Joined Teams Schedule Get Swap Shifts Change Requests",
					"action": "Get swapShiftsChangeRequests from users",
					"description": "Get swapShiftsChangeRequests from users",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/schedule/swapShiftsChangeRequests/{{$parameter[\"swapShiftsChangeRequest-id\"]}}"
						}
					}
				},
				{
					"name": "Users Joined Teams Schedule Update Swap Shifts Change Requests",
					"value": "Users Joined Teams Schedule Update Swap Shifts Change Requests",
					"action": "Update the navigation property swapShiftsChangeRequests in users",
					"description": "Update the navigation property swapShiftsChangeRequests in users",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/schedule/swapShiftsChangeRequests/{{$parameter[\"swapShiftsChangeRequest-id\"]}}"
						}
					}
				},
				{
					"name": "Users Joined Teams Schedule List Time Off Reasons",
					"value": "Users Joined Teams Schedule List Time Off Reasons",
					"action": "List timeOffReasons",
					"description": "Get the list of timeOffReasons in a schedule.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/schedule/timeOffReasons"
						}
					}
				},
				{
					"name": "Users Joined Teams Schedule Create Time Off Reasons",
					"value": "Users Joined Teams Schedule Create Time Off Reasons",
					"action": "Create timeOffReason",
					"description": "Create a new timeOffReason.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/schedule/timeOffReasons"
						}
					}
				},
				{
					"name": "Users Joined Teams Schedule Delete Time Off Reasons",
					"value": "Users Joined Teams Schedule Delete Time Off Reasons",
					"action": "Delete navigation property timeOffReasons for users",
					"description": "Delete navigation property timeOffReasons for users",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/schedule/timeOffReasons/{{$parameter[\"timeOffReason-id\"]}}"
						}
					}
				},
				{
					"name": "Users Joined Teams Schedule Get Time Off Reasons",
					"value": "Users Joined Teams Schedule Get Time Off Reasons",
					"action": "Get timeOffReasons from users",
					"description": "The set of reasons for a time off in the schedule.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/schedule/timeOffReasons/{{$parameter[\"timeOffReason-id\"]}}"
						}
					}
				},
				{
					"name": "Users Joined Teams Schedule Update Time Off Reasons",
					"value": "Users Joined Teams Schedule Update Time Off Reasons",
					"action": "Update the navigation property timeOffReasons in users",
					"description": "Update the navigation property timeOffReasons in users",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/schedule/timeOffReasons/{{$parameter[\"timeOffReason-id\"]}}"
						}
					}
				},
				{
					"name": "Users Joined Teams Schedule List Time Off Requests",
					"value": "Users Joined Teams Schedule List Time Off Requests",
					"action": "List timeOffRequest",
					"description": "Retrieve a list of timeOffRequest objects in the team.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/schedule/timeOffRequests"
						}
					}
				},
				{
					"name": "Users Joined Teams Schedule Create Time Off Requests",
					"value": "Users Joined Teams Schedule Create Time Off Requests",
					"action": "Create new navigation property to timeOffRequests for users",
					"description": "Create new navigation property to timeOffRequests for users",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/schedule/timeOffRequests"
						}
					}
				},
				{
					"name": "Users Joined Teams Schedule Delete Time Off Requests",
					"value": "Users Joined Teams Schedule Delete Time Off Requests",
					"action": "Delete navigation property timeOffRequests for users",
					"description": "Delete navigation property timeOffRequests for users",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/schedule/timeOffRequests/{{$parameter[\"timeOffRequest-id\"]}}"
						}
					}
				},
				{
					"name": "Users Joined Teams Schedule Get Time Off Requests",
					"value": "Users Joined Teams Schedule Get Time Off Requests",
					"action": "Get timeOffRequests from users",
					"description": "Get timeOffRequests from users",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/schedule/timeOffRequests/{{$parameter[\"timeOffRequest-id\"]}}"
						}
					}
				},
				{
					"name": "Users Joined Teams Schedule Update Time Off Requests",
					"value": "Users Joined Teams Schedule Update Time Off Requests",
					"action": "Update the navigation property timeOffRequests in users",
					"description": "Update the navigation property timeOffRequests in users",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/schedule/timeOffRequests/{{$parameter[\"timeOffRequest-id\"]}}"
						}
					}
				},
				{
					"name": "Users Joined Teams Schedule List Times Off",
					"value": "Users Joined Teams Schedule List Times Off",
					"action": "List timesOff",
					"description": "Get the list of timeOff instances in a schedule.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/schedule/timesOff"
						}
					}
				},
				{
					"name": "Users Joined Teams Schedule Create Times Off",
					"value": "Users Joined Teams Schedule Create Times Off",
					"action": "Create timeOff",
					"description": "Create a new timeOff instance in a schedule.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/schedule/timesOff"
						}
					}
				},
				{
					"name": "Users Joined Teams Schedule Delete Times Off",
					"value": "Users Joined Teams Schedule Delete Times Off",
					"action": "Delete navigation property timesOff for users",
					"description": "Delete navigation property timesOff for users",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/schedule/timesOff/{{$parameter[\"timeOff-id\"]}}"
						}
					}
				},
				{
					"name": "Users Joined Teams Schedule Get Times Off",
					"value": "Users Joined Teams Schedule Get Times Off",
					"action": "Get timesOff from users",
					"description": "The instances of times off in the schedule.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/schedule/timesOff/{{$parameter[\"timeOff-id\"]}}"
						}
					}
				},
				{
					"name": "Users Joined Teams Schedule Update Times Off",
					"value": "Users Joined Teams Schedule Update Times Off",
					"action": "Update the navigation property timesOff in users",
					"description": "Update the navigation property timesOff in users",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/schedule/timesOff/{{$parameter[\"timeOff-id\"]}}"
						}
					}
				},
				{
					"name": "Users Joined Teams List Tags",
					"value": "Users Joined Teams List Tags",
					"action": "List teamworkTags",
					"description": "Get a list of the tag objects and their properties.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/tags"
						}
					}
				},
				{
					"name": "Users Joined Teams Create Tags",
					"value": "Users Joined Teams Create Tags",
					"action": "Create teamworkTag",
					"description": "Create a standard tag for members in a team.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/tags"
						}
					}
				},
				{
					"name": "Users Joined Teams Delete Tags",
					"value": "Users Joined Teams Delete Tags",
					"action": "Delete navigation property tags for users",
					"description": "Delete navigation property tags for users",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/tags/{{$parameter[\"teamworkTag-id\"]}}"
						}
					}
				},
				{
					"name": "Users Joined Teams Get Tags",
					"value": "Users Joined Teams Get Tags",
					"action": "Get tags from users",
					"description": "The tags associated with the team.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/tags/{{$parameter[\"teamworkTag-id\"]}}"
						}
					}
				},
				{
					"name": "Users Joined Teams Update Tags",
					"value": "Users Joined Teams Update Tags",
					"action": "Update the navigation property tags in users",
					"description": "Update the navigation property tags in users",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/tags/{{$parameter[\"teamworkTag-id\"]}}"
						}
					}
				},
				{
					"name": "Users Joined Teams Tags List Members",
					"value": "Users Joined Teams Tags List Members",
					"action": "List members in a teamworkTag",
					"description": "Get a list of the members of a standard tag in a team and their properties.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/tags/{{$parameter[\"teamworkTag-id\"]}}/members"
						}
					}
				},
				{
					"name": "Users Joined Teams Tags Create Members",
					"value": "Users Joined Teams Tags Create Members",
					"action": "Create teamworkTagMember",
					"description": "Create a new teamworkTagMember object in a team.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/tags/{{$parameter[\"teamworkTag-id\"]}}/members"
						}
					}
				},
				{
					"name": "Users Joined Teams Tags Delete Members",
					"value": "Users Joined Teams Tags Delete Members",
					"action": "Delete navigation property members for users",
					"description": "Delete navigation property members for users",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/tags/{{$parameter[\"teamworkTag-id\"]}}/members/{{$parameter[\"teamworkTagMember-id\"]}}"
						}
					}
				},
				{
					"name": "Users Joined Teams Tags Get Members",
					"value": "Users Joined Teams Tags Get Members",
					"action": "Get members from users",
					"description": "Users assigned to the tag.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/tags/{{$parameter[\"teamworkTag-id\"]}}/members/{{$parameter[\"teamworkTagMember-id\"]}}"
						}
					}
				},
				{
					"name": "Users Joined Teams Tags Update Members",
					"value": "Users Joined Teams Tags Update Members",
					"action": "Update the navigation property members in users",
					"description": "Update the navigation property members in users",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/tags/{{$parameter[\"teamworkTag-id\"]}}/members/{{$parameter[\"teamworkTagMember-id\"]}}"
						}
					}
				},
				{
					"name": "Users Joined Teams Get Template",
					"value": "Users Joined Teams Get Template",
					"action": "Get template from users",
					"description": "The template this team was created from. See available templates.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/template"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /users/{user-id}/joinedTeams",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users List Joined Teams"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "%24top",
			"description": "Show only the first n items",
			"default": 50,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$top",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users List Joined Teams"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "%24skip",
			"description": "Skip the first n items",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$skip",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users List Joined Teams"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "%24search",
			"description": "Search items by search phrases",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$search",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users List Joined Teams"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "%24filter",
			"description": "Filter items by property values",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users List Joined Teams"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "%24count",
			"description": "Include count of items",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "$count",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users List Joined Teams"
					]
				}
			}
		},
		{
			"displayName": "Orderby",
			"name": "%24orderby",
			"description": "Order items by property values",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$orderby",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users List Joined Teams"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users List Joined Teams"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users List Joined Teams"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/joinedTeams",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Create Joined Teams"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/joinedTeams<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Create Joined Teams"
					]
				}
			}
		},
		{
			"displayName": "DELETE /users/{user-id}/joinedTeams/{team-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Delete Joined Teams"
					]
				}
			}
		},
		{
			"displayName": "If Match",
			"name": "If-Match",
			"description": "ETag",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"If-Match": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Delete Joined Teams"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/joinedTeams/{team-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Get Joined Teams"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Get Joined Teams"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Get Joined Teams"
					]
				}
			}
		},
		{
			"displayName": "PATCH /users/{user-id}/joinedTeams/{team-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Update Joined Teams"
					]
				}
			}
		},
		{
			"displayName": "PATCH /users/{user-id}/joinedTeams/{team-id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Update Joined Teams"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/joinedTeams/{team-id}/allChannels",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams List All Channels"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "%24top",
			"description": "Show only the first n items",
			"default": 50,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$top",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams List All Channels"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "%24skip",
			"description": "Skip the first n items",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$skip",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams List All Channels"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "%24search",
			"description": "Search items by search phrases",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$search",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams List All Channels"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "%24filter",
			"description": "Filter items by property values",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams List All Channels"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "%24count",
			"description": "Include count of items",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "$count",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams List All Channels"
					]
				}
			}
		},
		{
			"displayName": "Orderby",
			"name": "%24orderby",
			"description": "Order items by property values",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$orderby",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams List All Channels"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams List All Channels"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams List All Channels"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/joinedTeams/{team-id}/allChannels/{channel-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Get All Channels"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Get All Channels"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Get All Channels"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/joinedTeams/{team-id}/channels",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams List Channels"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "%24top",
			"description": "Show only the first n items",
			"default": 50,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$top",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams List Channels"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "%24skip",
			"description": "Skip the first n items",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$skip",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams List Channels"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "%24search",
			"description": "Search items by search phrases",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$search",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams List Channels"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "%24filter",
			"description": "Filter items by property values",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams List Channels"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "%24count",
			"description": "Include count of items",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "$count",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams List Channels"
					]
				}
			}
		},
		{
			"displayName": "Orderby",
			"name": "%24orderby",
			"description": "Order items by property values",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$orderby",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams List Channels"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams List Channels"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams List Channels"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/joinedTeams/{team-id}/channels",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Create Channels"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/joinedTeams/{team-id}/channels<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Create Channels"
					]
				}
			}
		},
		{
			"displayName": "DELETE /users/{user-id}/joinedTeams/{team-id}/channels/{channel-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Delete Channels"
					]
				}
			}
		},
		{
			"displayName": "If Match",
			"name": "If-Match",
			"description": "ETag",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"If-Match": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Delete Channels"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/joinedTeams/{team-id}/channels/{channel-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Get Channels"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Get Channels"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Get Channels"
					]
				}
			}
		},
		{
			"displayName": "PATCH /users/{user-id}/joinedTeams/{team-id}/channels/{channel-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Update Channels"
					]
				}
			}
		},
		{
			"displayName": "PATCH /users/{user-id}/joinedTeams/{team-id}/channels/{channel-id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Update Channels"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/joinedTeams/{team-id}/channels/{channel-id}/filesFolder",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Get Files Folder"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Get Files Folder"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Get Files Folder"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/joinedTeams/{team-id}/channels/{channel-id}/filesFolder/content",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Get Files Folder Content"
					]
				}
			}
		},
		{
			"displayName": "PUT /users/{user-id}/joinedTeams/{team-id}/channels/{channel-id}/filesFolder/content",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Update Files Folder Content"
					]
				}
			}
		},
		{
			"displayName": "PUT /users/{user-id}/joinedTeams/{team-id}/channels/{channel-id}/filesFolder/content<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Update Files Folder Content"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/joinedTeams/{team-id}/channels/{channel-id}/members",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels List Members"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "%24top",
			"description": "Show only the first n items",
			"default": 50,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$top",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels List Members"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "%24skip",
			"description": "Skip the first n items",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$skip",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels List Members"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "%24search",
			"description": "Search items by search phrases",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$search",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels List Members"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "%24filter",
			"description": "Filter items by property values",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels List Members"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "%24count",
			"description": "Include count of items",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "$count",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels List Members"
					]
				}
			}
		},
		{
			"displayName": "Orderby",
			"name": "%24orderby",
			"description": "Order items by property values",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$orderby",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels List Members"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels List Members"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels List Members"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/joinedTeams/{team-id}/channels/{channel-id}/members",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Create Members"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/joinedTeams/{team-id}/channels/{channel-id}/members<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Create Members"
					]
				}
			}
		},
		{
			"displayName": "DELETE /users/{user-id}/joinedTeams/{team-id}/channels/{channel-id}/members/{conversationMember-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Delete Members"
					]
				}
			}
		},
		{
			"displayName": "If Match",
			"name": "If-Match",
			"description": "ETag",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"If-Match": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Delete Members"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/joinedTeams/{team-id}/channels/{channel-id}/members/{conversationMember-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Get Members"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Get Members"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Get Members"
					]
				}
			}
		},
		{
			"displayName": "PATCH /users/{user-id}/joinedTeams/{team-id}/channels/{channel-id}/members/{conversationMember-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Update Members"
					]
				}
			}
		},
		{
			"displayName": "PATCH /users/{user-id}/joinedTeams/{team-id}/channels/{channel-id}/members/{conversationMember-id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Update Members"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/joinedTeams/{team-id}/channels/{channel-id}/messages",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels List Messages"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "%24top",
			"description": "Show only the first n items",
			"default": 50,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$top",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels List Messages"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "%24skip",
			"description": "Skip the first n items",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$skip",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels List Messages"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "%24search",
			"description": "Search items by search phrases",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$search",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels List Messages"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "%24filter",
			"description": "Filter items by property values",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels List Messages"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "%24count",
			"description": "Include count of items",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "$count",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels List Messages"
					]
				}
			}
		},
		{
			"displayName": "Orderby",
			"name": "%24orderby",
			"description": "Order items by property values",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$orderby",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels List Messages"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels List Messages"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels List Messages"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/joinedTeams/{team-id}/channels/{channel-id}/messages",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Create Messages"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/joinedTeams/{team-id}/channels/{channel-id}/messages<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Create Messages"
					]
				}
			}
		},
		{
			"displayName": "DELETE /users/{user-id}/joinedTeams/{team-id}/channels/{channel-id}/messages/{chatMessage-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Delete Messages"
					]
				}
			}
		},
		{
			"displayName": "If Match",
			"name": "If-Match",
			"description": "ETag",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"If-Match": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Delete Messages"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/joinedTeams/{team-id}/channels/{channel-id}/messages/{chatMessage-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Get Messages"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Get Messages"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Get Messages"
					]
				}
			}
		},
		{
			"displayName": "PATCH /users/{user-id}/joinedTeams/{team-id}/channels/{channel-id}/messages/{chatMessage-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Update Messages"
					]
				}
			}
		},
		{
			"displayName": "PATCH /users/{user-id}/joinedTeams/{team-id}/channels/{channel-id}/messages/{chatMessage-id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Update Messages"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/joinedTeams/{team-id}/channels/{channel-id}/messages/{chatMessage-id}/hostedContents",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Messages List Hosted Contents"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "%24top",
			"description": "Show only the first n items",
			"default": 50,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$top",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Messages List Hosted Contents"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "%24skip",
			"description": "Skip the first n items",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$skip",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Messages List Hosted Contents"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "%24search",
			"description": "Search items by search phrases",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$search",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Messages List Hosted Contents"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "%24filter",
			"description": "Filter items by property values",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Messages List Hosted Contents"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "%24count",
			"description": "Include count of items",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "$count",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Messages List Hosted Contents"
					]
				}
			}
		},
		{
			"displayName": "Orderby",
			"name": "%24orderby",
			"description": "Order items by property values",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$orderby",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Messages List Hosted Contents"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Messages List Hosted Contents"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Messages List Hosted Contents"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/joinedTeams/{team-id}/channels/{channel-id}/messages/{chatMessage-id}/hostedContents",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Messages Create Hosted Contents"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/joinedTeams/{team-id}/channels/{channel-id}/messages/{chatMessage-id}/hostedContents<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Messages Create Hosted Contents"
					]
				}
			}
		},
		{
			"displayName": "DELETE /users/{user-id}/joinedTeams/{team-id}/channels/{channel-id}/messages/{chatMessage-id}/hostedContents/{chatMessageHostedContent-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Messages Delete Hosted Contents"
					]
				}
			}
		},
		{
			"displayName": "If Match",
			"name": "If-Match",
			"description": "ETag",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"If-Match": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Messages Delete Hosted Contents"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/joinedTeams/{team-id}/channels/{channel-id}/messages/{chatMessage-id}/hostedContents/{chatMessageHostedContent-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Messages Get Hosted Contents"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Messages Get Hosted Contents"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Messages Get Hosted Contents"
					]
				}
			}
		},
		{
			"displayName": "PATCH /users/{user-id}/joinedTeams/{team-id}/channels/{channel-id}/messages/{chatMessage-id}/hostedContents/{chatMessageHostedContent-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Messages Update Hosted Contents"
					]
				}
			}
		},
		{
			"displayName": "PATCH /users/{user-id}/joinedTeams/{team-id}/channels/{channel-id}/messages/{chatMessage-id}/hostedContents/{chatMessageHostedContent-id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Messages Update Hosted Contents"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/joinedTeams/{team-id}/channels/{channel-id}/messages/{chatMessage-id}/replies",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Messages List Replies"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "%24top",
			"description": "Show only the first n items",
			"default": 50,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$top",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Messages List Replies"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "%24skip",
			"description": "Skip the first n items",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$skip",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Messages List Replies"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "%24search",
			"description": "Search items by search phrases",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$search",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Messages List Replies"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "%24filter",
			"description": "Filter items by property values",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Messages List Replies"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "%24count",
			"description": "Include count of items",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "$count",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Messages List Replies"
					]
				}
			}
		},
		{
			"displayName": "Orderby",
			"name": "%24orderby",
			"description": "Order items by property values",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$orderby",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Messages List Replies"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Messages List Replies"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Messages List Replies"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/joinedTeams/{team-id}/channels/{channel-id}/messages/{chatMessage-id}/replies",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Messages Create Replies"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/joinedTeams/{team-id}/channels/{channel-id}/messages/{chatMessage-id}/replies<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Messages Create Replies"
					]
				}
			}
		},
		{
			"displayName": "DELETE /users/{user-id}/joinedTeams/{team-id}/channels/{channel-id}/messages/{chatMessage-id}/replies/{chatMessage-id1}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Messages Delete Replies"
					]
				}
			}
		},
		{
			"displayName": "If Match",
			"name": "If-Match",
			"description": "ETag",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"If-Match": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Messages Delete Replies"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/joinedTeams/{team-id}/channels/{channel-id}/messages/{chatMessage-id}/replies/{chatMessage-id1}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Messages Get Replies"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Messages Get Replies"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Messages Get Replies"
					]
				}
			}
		},
		{
			"displayName": "PATCH /users/{user-id}/joinedTeams/{team-id}/channels/{channel-id}/messages/{chatMessage-id}/replies/{chatMessage-id1}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Messages Update Replies"
					]
				}
			}
		},
		{
			"displayName": "PATCH /users/{user-id}/joinedTeams/{team-id}/channels/{channel-id}/messages/{chatMessage-id}/replies/{chatMessage-id1}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Messages Update Replies"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/joinedTeams/{team-id}/channels/{channel-id}/messages/{chatMessage-id}/replies/{chatMessage-id1}/hostedContents",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Messages Replies List Hosted Contents"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "%24top",
			"description": "Show only the first n items",
			"default": 50,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$top",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Messages Replies List Hosted Contents"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "%24skip",
			"description": "Skip the first n items",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$skip",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Messages Replies List Hosted Contents"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "%24search",
			"description": "Search items by search phrases",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$search",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Messages Replies List Hosted Contents"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "%24filter",
			"description": "Filter items by property values",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Messages Replies List Hosted Contents"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "%24count",
			"description": "Include count of items",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "$count",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Messages Replies List Hosted Contents"
					]
				}
			}
		},
		{
			"displayName": "Orderby",
			"name": "%24orderby",
			"description": "Order items by property values",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$orderby",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Messages Replies List Hosted Contents"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Messages Replies List Hosted Contents"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Messages Replies List Hosted Contents"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/joinedTeams/{team-id}/channels/{channel-id}/messages/{chatMessage-id}/replies/{chatMessage-id1}/hostedContents",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Messages Replies Create Hosted Contents"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/joinedTeams/{team-id}/channels/{channel-id}/messages/{chatMessage-id}/replies/{chatMessage-id1}/hostedContents<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Messages Replies Create Hosted Contents"
					]
				}
			}
		},
		{
			"displayName": "DELETE /users/{user-id}/joinedTeams/{team-id}/channels/{channel-id}/messages/{chatMessage-id}/replies/{chatMessage-id1}/hostedContents/{chatMessageHostedContent-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Messages Replies Delete Hosted Contents"
					]
				}
			}
		},
		{
			"displayName": "If Match",
			"name": "If-Match",
			"description": "ETag",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"If-Match": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Messages Replies Delete Hosted Contents"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/joinedTeams/{team-id}/channels/{channel-id}/messages/{chatMessage-id}/replies/{chatMessage-id1}/hostedContents/{chatMessageHostedContent-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Messages Replies Get Hosted Contents"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Messages Replies Get Hosted Contents"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Messages Replies Get Hosted Contents"
					]
				}
			}
		},
		{
			"displayName": "PATCH /users/{user-id}/joinedTeams/{team-id}/channels/{channel-id}/messages/{chatMessage-id}/replies/{chatMessage-id1}/hostedContents/{chatMessageHostedContent-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Messages Replies Update Hosted Contents"
					]
				}
			}
		},
		{
			"displayName": "PATCH /users/{user-id}/joinedTeams/{team-id}/channels/{channel-id}/messages/{chatMessage-id}/replies/{chatMessage-id1}/hostedContents/{chatMessageHostedContent-id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Messages Replies Update Hosted Contents"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/joinedTeams/{team-id}/channels/{channel-id}/sharedWithTeams",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels List Shared With Teams"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "%24top",
			"description": "Show only the first n items",
			"default": 50,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$top",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels List Shared With Teams"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "%24skip",
			"description": "Skip the first n items",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$skip",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels List Shared With Teams"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "%24search",
			"description": "Search items by search phrases",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$search",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels List Shared With Teams"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "%24filter",
			"description": "Filter items by property values",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels List Shared With Teams"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "%24count",
			"description": "Include count of items",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "$count",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels List Shared With Teams"
					]
				}
			}
		},
		{
			"displayName": "Orderby",
			"name": "%24orderby",
			"description": "Order items by property values",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$orderby",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels List Shared With Teams"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels List Shared With Teams"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels List Shared With Teams"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/joinedTeams/{team-id}/channels/{channel-id}/sharedWithTeams",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Create Shared With Teams"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/joinedTeams/{team-id}/channels/{channel-id}/sharedWithTeams<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Create Shared With Teams"
					]
				}
			}
		},
		{
			"displayName": "DELETE /users/{user-id}/joinedTeams/{team-id}/channels/{channel-id}/sharedWithTeams/{sharedWithChannelTeamInfo-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Delete Shared With Teams"
					]
				}
			}
		},
		{
			"displayName": "If Match",
			"name": "If-Match",
			"description": "ETag",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"If-Match": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Delete Shared With Teams"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/joinedTeams/{team-id}/channels/{channel-id}/sharedWithTeams/{sharedWithChannelTeamInfo-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Get Shared With Teams"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Get Shared With Teams"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Get Shared With Teams"
					]
				}
			}
		},
		{
			"displayName": "PATCH /users/{user-id}/joinedTeams/{team-id}/channels/{channel-id}/sharedWithTeams/{sharedWithChannelTeamInfo-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Update Shared With Teams"
					]
				}
			}
		},
		{
			"displayName": "PATCH /users/{user-id}/joinedTeams/{team-id}/channels/{channel-id}/sharedWithTeams/{sharedWithChannelTeamInfo-id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Update Shared With Teams"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/joinedTeams/{team-id}/channels/{channel-id}/sharedWithTeams/{sharedWithChannelTeamInfo-id}/allowedMembers",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Shared With Teams List Allowed Members"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "%24top",
			"description": "Show only the first n items",
			"default": 50,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$top",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Shared With Teams List Allowed Members"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "%24skip",
			"description": "Skip the first n items",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$skip",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Shared With Teams List Allowed Members"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "%24search",
			"description": "Search items by search phrases",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$search",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Shared With Teams List Allowed Members"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "%24filter",
			"description": "Filter items by property values",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Shared With Teams List Allowed Members"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "%24count",
			"description": "Include count of items",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "$count",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Shared With Teams List Allowed Members"
					]
				}
			}
		},
		{
			"displayName": "Orderby",
			"name": "%24orderby",
			"description": "Order items by property values",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$orderby",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Shared With Teams List Allowed Members"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Shared With Teams List Allowed Members"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Shared With Teams List Allowed Members"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/joinedTeams/{team-id}/channels/{channel-id}/sharedWithTeams/{sharedWithChannelTeamInfo-id}/allowedMembers/{conversationMember-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Shared With Teams Get Allowed Members"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Shared With Teams Get Allowed Members"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Shared With Teams Get Allowed Members"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/joinedTeams/{team-id}/channels/{channel-id}/tabs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels List Tabs"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "%24top",
			"description": "Show only the first n items",
			"default": 50,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$top",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels List Tabs"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "%24skip",
			"description": "Skip the first n items",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$skip",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels List Tabs"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "%24search",
			"description": "Search items by search phrases",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$search",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels List Tabs"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "%24filter",
			"description": "Filter items by property values",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels List Tabs"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "%24count",
			"description": "Include count of items",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "$count",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels List Tabs"
					]
				}
			}
		},
		{
			"displayName": "Orderby",
			"name": "%24orderby",
			"description": "Order items by property values",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$orderby",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels List Tabs"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels List Tabs"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels List Tabs"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/joinedTeams/{team-id}/channels/{channel-id}/tabs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Create Tabs"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/joinedTeams/{team-id}/channels/{channel-id}/tabs<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Create Tabs"
					]
				}
			}
		},
		{
			"displayName": "DELETE /users/{user-id}/joinedTeams/{team-id}/channels/{channel-id}/tabs/{teamsTab-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Delete Tabs"
					]
				}
			}
		},
		{
			"displayName": "If Match",
			"name": "If-Match",
			"description": "ETag",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"If-Match": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Delete Tabs"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/joinedTeams/{team-id}/channels/{channel-id}/tabs/{teamsTab-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Get Tabs"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Get Tabs"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Get Tabs"
					]
				}
			}
		},
		{
			"displayName": "PATCH /users/{user-id}/joinedTeams/{team-id}/channels/{channel-id}/tabs/{teamsTab-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Update Tabs"
					]
				}
			}
		},
		{
			"displayName": "PATCH /users/{user-id}/joinedTeams/{team-id}/channels/{channel-id}/tabs/{teamsTab-id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Update Tabs"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/joinedTeams/{team-id}/channels/{channel-id}/tabs/{teamsTab-id}/teamsApp",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Tabs Get Teams App"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Tabs Get Teams App"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Channels Tabs Get Teams App"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/joinedTeams/{team-id}/group",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Get Group"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Get Group"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Get Group"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/joinedTeams/{team-id}/incomingChannels",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams List Incoming Channels"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "%24top",
			"description": "Show only the first n items",
			"default": 50,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$top",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams List Incoming Channels"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "%24skip",
			"description": "Skip the first n items",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$skip",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams List Incoming Channels"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "%24search",
			"description": "Search items by search phrases",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$search",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams List Incoming Channels"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "%24filter",
			"description": "Filter items by property values",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams List Incoming Channels"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "%24count",
			"description": "Include count of items",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "$count",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams List Incoming Channels"
					]
				}
			}
		},
		{
			"displayName": "Orderby",
			"name": "%24orderby",
			"description": "Order items by property values",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$orderby",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams List Incoming Channels"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams List Incoming Channels"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams List Incoming Channels"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/joinedTeams/{team-id}/incomingChannels/{channel-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Get Incoming Channels"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Get Incoming Channels"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Get Incoming Channels"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/joinedTeams/{team-id}/installedApps",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams List Installed Apps"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "%24top",
			"description": "Show only the first n items",
			"default": 50,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$top",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams List Installed Apps"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "%24skip",
			"description": "Skip the first n items",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$skip",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams List Installed Apps"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "%24search",
			"description": "Search items by search phrases",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$search",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams List Installed Apps"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "%24filter",
			"description": "Filter items by property values",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams List Installed Apps"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "%24count",
			"description": "Include count of items",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "$count",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams List Installed Apps"
					]
				}
			}
		},
		{
			"displayName": "Orderby",
			"name": "%24orderby",
			"description": "Order items by property values",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$orderby",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams List Installed Apps"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams List Installed Apps"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams List Installed Apps"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/joinedTeams/{team-id}/installedApps",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Create Installed Apps"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/joinedTeams/{team-id}/installedApps<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Create Installed Apps"
					]
				}
			}
		},
		{
			"displayName": "DELETE /users/{user-id}/joinedTeams/{team-id}/installedApps/{teamsAppInstallation-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Delete Installed Apps"
					]
				}
			}
		},
		{
			"displayName": "If Match",
			"name": "If-Match",
			"description": "ETag",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"If-Match": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Delete Installed Apps"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/joinedTeams/{team-id}/installedApps/{teamsAppInstallation-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Get Installed Apps"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Get Installed Apps"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Get Installed Apps"
					]
				}
			}
		},
		{
			"displayName": "PATCH /users/{user-id}/joinedTeams/{team-id}/installedApps/{teamsAppInstallation-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Update Installed Apps"
					]
				}
			}
		},
		{
			"displayName": "PATCH /users/{user-id}/joinedTeams/{team-id}/installedApps/{teamsAppInstallation-id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Update Installed Apps"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/joinedTeams/{team-id}/installedApps/{teamsAppInstallation-id}/teamsApp",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Installed Apps Get Teams App"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Installed Apps Get Teams App"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Installed Apps Get Teams App"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/joinedTeams/{team-id}/installedApps/{teamsAppInstallation-id}/teamsAppDefinition",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Installed Apps Get Teams App Definition"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Installed Apps Get Teams App Definition"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Installed Apps Get Teams App Definition"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/joinedTeams/{team-id}/members",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams List Members"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "%24top",
			"description": "Show only the first n items",
			"default": 50,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$top",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams List Members"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "%24skip",
			"description": "Skip the first n items",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$skip",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams List Members"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "%24search",
			"description": "Search items by search phrases",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$search",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams List Members"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "%24filter",
			"description": "Filter items by property values",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams List Members"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "%24count",
			"description": "Include count of items",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "$count",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams List Members"
					]
				}
			}
		},
		{
			"displayName": "Orderby",
			"name": "%24orderby",
			"description": "Order items by property values",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$orderby",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams List Members"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams List Members"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams List Members"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/joinedTeams/{team-id}/members",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Create Members"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/joinedTeams/{team-id}/members<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Create Members"
					]
				}
			}
		},
		{
			"displayName": "DELETE /users/{user-id}/joinedTeams/{team-id}/members/{conversationMember-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Delete Members"
					]
				}
			}
		},
		{
			"displayName": "If Match",
			"name": "If-Match",
			"description": "ETag",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"If-Match": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Delete Members"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/joinedTeams/{team-id}/members/{conversationMember-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Get Members"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Get Members"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Get Members"
					]
				}
			}
		},
		{
			"displayName": "PATCH /users/{user-id}/joinedTeams/{team-id}/members/{conversationMember-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Update Members"
					]
				}
			}
		},
		{
			"displayName": "PATCH /users/{user-id}/joinedTeams/{team-id}/members/{conversationMember-id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Update Members"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/joinedTeams/{team-id}/operations",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams List Operations"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "%24top",
			"description": "Show only the first n items",
			"default": 50,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$top",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams List Operations"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "%24skip",
			"description": "Skip the first n items",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$skip",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams List Operations"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "%24search",
			"description": "Search items by search phrases",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$search",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams List Operations"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "%24filter",
			"description": "Filter items by property values",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams List Operations"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "%24count",
			"description": "Include count of items",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "$count",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams List Operations"
					]
				}
			}
		},
		{
			"displayName": "Orderby",
			"name": "%24orderby",
			"description": "Order items by property values",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$orderby",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams List Operations"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams List Operations"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams List Operations"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/joinedTeams/{team-id}/operations",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Create Operations"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/joinedTeams/{team-id}/operations<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Create Operations"
					]
				}
			}
		},
		{
			"displayName": "DELETE /users/{user-id}/joinedTeams/{team-id}/operations/{teamsAsyncOperation-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Delete Operations"
					]
				}
			}
		},
		{
			"displayName": "If Match",
			"name": "If-Match",
			"description": "ETag",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"If-Match": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Delete Operations"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/joinedTeams/{team-id}/operations/{teamsAsyncOperation-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Get Operations"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Get Operations"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Get Operations"
					]
				}
			}
		},
		{
			"displayName": "PATCH /users/{user-id}/joinedTeams/{team-id}/operations/{teamsAsyncOperation-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Update Operations"
					]
				}
			}
		},
		{
			"displayName": "PATCH /users/{user-id}/joinedTeams/{team-id}/operations/{teamsAsyncOperation-id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Update Operations"
					]
				}
			}
		},
		{
			"displayName": "DELETE /users/{user-id}/joinedTeams/{team-id}/photo",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Delete Photo"
					]
				}
			}
		},
		{
			"displayName": "If Match",
			"name": "If-Match",
			"description": "ETag",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"If-Match": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Delete Photo"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/joinedTeams/{team-id}/photo",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Get Photo"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Get Photo"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Get Photo"
					]
				}
			}
		},
		{
			"displayName": "PATCH /users/{user-id}/joinedTeams/{team-id}/photo",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Update Photo"
					]
				}
			}
		},
		{
			"displayName": "PATCH /users/{user-id}/joinedTeams/{team-id}/photo<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Update Photo"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/joinedTeams/{team-id}/photo/$value",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Get Photo Content"
					]
				}
			}
		},
		{
			"displayName": "PUT /users/{user-id}/joinedTeams/{team-id}/photo/$value",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Update Photo Content"
					]
				}
			}
		},
		{
			"displayName": "PUT /users/{user-id}/joinedTeams/{team-id}/photo/$value<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Update Photo Content"
					]
				}
			}
		},
		{
			"displayName": "DELETE /users/{user-id}/joinedTeams/{team-id}/primaryChannel",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Delete Primary Channel"
					]
				}
			}
		},
		{
			"displayName": "If Match",
			"name": "If-Match",
			"description": "ETag",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"If-Match": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Delete Primary Channel"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/joinedTeams/{team-id}/primaryChannel",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Get Primary Channel"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Get Primary Channel"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Get Primary Channel"
					]
				}
			}
		},
		{
			"displayName": "PATCH /users/{user-id}/joinedTeams/{team-id}/primaryChannel",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Update Primary Channel"
					]
				}
			}
		},
		{
			"displayName": "PATCH /users/{user-id}/joinedTeams/{team-id}/primaryChannel<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Update Primary Channel"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/joinedTeams/{team-id}/primaryChannel/filesFolder",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Get Files Folder"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Get Files Folder"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Get Files Folder"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/joinedTeams/{team-id}/primaryChannel/filesFolder/content",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Get Files Folder Content"
					]
				}
			}
		},
		{
			"displayName": "PUT /users/{user-id}/joinedTeams/{team-id}/primaryChannel/filesFolder/content",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Update Files Folder Content"
					]
				}
			}
		},
		{
			"displayName": "PUT /users/{user-id}/joinedTeams/{team-id}/primaryChannel/filesFolder/content<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Update Files Folder Content"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/joinedTeams/{team-id}/primaryChannel/members",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel List Members"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "%24top",
			"description": "Show only the first n items",
			"default": 50,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$top",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel List Members"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "%24skip",
			"description": "Skip the first n items",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$skip",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel List Members"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "%24search",
			"description": "Search items by search phrases",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$search",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel List Members"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "%24filter",
			"description": "Filter items by property values",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel List Members"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "%24count",
			"description": "Include count of items",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "$count",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel List Members"
					]
				}
			}
		},
		{
			"displayName": "Orderby",
			"name": "%24orderby",
			"description": "Order items by property values",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$orderby",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel List Members"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel List Members"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel List Members"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/joinedTeams/{team-id}/primaryChannel/members",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Create Members"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/joinedTeams/{team-id}/primaryChannel/members<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Create Members"
					]
				}
			}
		},
		{
			"displayName": "DELETE /users/{user-id}/joinedTeams/{team-id}/primaryChannel/members/{conversationMember-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Delete Members"
					]
				}
			}
		},
		{
			"displayName": "If Match",
			"name": "If-Match",
			"description": "ETag",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"If-Match": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Delete Members"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/joinedTeams/{team-id}/primaryChannel/members/{conversationMember-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Get Members"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Get Members"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Get Members"
					]
				}
			}
		},
		{
			"displayName": "PATCH /users/{user-id}/joinedTeams/{team-id}/primaryChannel/members/{conversationMember-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Update Members"
					]
				}
			}
		},
		{
			"displayName": "PATCH /users/{user-id}/joinedTeams/{team-id}/primaryChannel/members/{conversationMember-id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Update Members"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/joinedTeams/{team-id}/primaryChannel/messages",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel List Messages"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "%24top",
			"description": "Show only the first n items",
			"default": 50,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$top",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel List Messages"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "%24skip",
			"description": "Skip the first n items",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$skip",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel List Messages"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "%24search",
			"description": "Search items by search phrases",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$search",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel List Messages"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "%24filter",
			"description": "Filter items by property values",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel List Messages"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "%24count",
			"description": "Include count of items",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "$count",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel List Messages"
					]
				}
			}
		},
		{
			"displayName": "Orderby",
			"name": "%24orderby",
			"description": "Order items by property values",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$orderby",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel List Messages"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel List Messages"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel List Messages"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/joinedTeams/{team-id}/primaryChannel/messages",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Create Messages"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/joinedTeams/{team-id}/primaryChannel/messages<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Create Messages"
					]
				}
			}
		},
		{
			"displayName": "DELETE /users/{user-id}/joinedTeams/{team-id}/primaryChannel/messages/{chatMessage-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Delete Messages"
					]
				}
			}
		},
		{
			"displayName": "If Match",
			"name": "If-Match",
			"description": "ETag",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"If-Match": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Delete Messages"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/joinedTeams/{team-id}/primaryChannel/messages/{chatMessage-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Get Messages"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Get Messages"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Get Messages"
					]
				}
			}
		},
		{
			"displayName": "PATCH /users/{user-id}/joinedTeams/{team-id}/primaryChannel/messages/{chatMessage-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Update Messages"
					]
				}
			}
		},
		{
			"displayName": "PATCH /users/{user-id}/joinedTeams/{team-id}/primaryChannel/messages/{chatMessage-id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Update Messages"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/joinedTeams/{team-id}/primaryChannel/messages/{chatMessage-id}/hostedContents",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Messages List Hosted Contents"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "%24top",
			"description": "Show only the first n items",
			"default": 50,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$top",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Messages List Hosted Contents"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "%24skip",
			"description": "Skip the first n items",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$skip",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Messages List Hosted Contents"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "%24search",
			"description": "Search items by search phrases",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$search",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Messages List Hosted Contents"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "%24filter",
			"description": "Filter items by property values",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Messages List Hosted Contents"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "%24count",
			"description": "Include count of items",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "$count",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Messages List Hosted Contents"
					]
				}
			}
		},
		{
			"displayName": "Orderby",
			"name": "%24orderby",
			"description": "Order items by property values",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$orderby",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Messages List Hosted Contents"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Messages List Hosted Contents"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Messages List Hosted Contents"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/joinedTeams/{team-id}/primaryChannel/messages/{chatMessage-id}/hostedContents",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Messages Create Hosted Contents"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/joinedTeams/{team-id}/primaryChannel/messages/{chatMessage-id}/hostedContents<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Messages Create Hosted Contents"
					]
				}
			}
		},
		{
			"displayName": "DELETE /users/{user-id}/joinedTeams/{team-id}/primaryChannel/messages/{chatMessage-id}/hostedContents/{chatMessageHostedContent-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Messages Delete Hosted Contents"
					]
				}
			}
		},
		{
			"displayName": "If Match",
			"name": "If-Match",
			"description": "ETag",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"If-Match": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Messages Delete Hosted Contents"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/joinedTeams/{team-id}/primaryChannel/messages/{chatMessage-id}/hostedContents/{chatMessageHostedContent-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Messages Get Hosted Contents"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Messages Get Hosted Contents"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Messages Get Hosted Contents"
					]
				}
			}
		},
		{
			"displayName": "PATCH /users/{user-id}/joinedTeams/{team-id}/primaryChannel/messages/{chatMessage-id}/hostedContents/{chatMessageHostedContent-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Messages Update Hosted Contents"
					]
				}
			}
		},
		{
			"displayName": "PATCH /users/{user-id}/joinedTeams/{team-id}/primaryChannel/messages/{chatMessage-id}/hostedContents/{chatMessageHostedContent-id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Messages Update Hosted Contents"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/joinedTeams/{team-id}/primaryChannel/messages/{chatMessage-id}/replies",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Messages List Replies"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "%24top",
			"description": "Show only the first n items",
			"default": 50,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$top",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Messages List Replies"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "%24skip",
			"description": "Skip the first n items",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$skip",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Messages List Replies"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "%24search",
			"description": "Search items by search phrases",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$search",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Messages List Replies"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "%24filter",
			"description": "Filter items by property values",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Messages List Replies"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "%24count",
			"description": "Include count of items",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "$count",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Messages List Replies"
					]
				}
			}
		},
		{
			"displayName": "Orderby",
			"name": "%24orderby",
			"description": "Order items by property values",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$orderby",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Messages List Replies"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Messages List Replies"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Messages List Replies"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/joinedTeams/{team-id}/primaryChannel/messages/{chatMessage-id}/replies",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Messages Create Replies"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/joinedTeams/{team-id}/primaryChannel/messages/{chatMessage-id}/replies<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Messages Create Replies"
					]
				}
			}
		},
		{
			"displayName": "DELETE /users/{user-id}/joinedTeams/{team-id}/primaryChannel/messages/{chatMessage-id}/replies/{chatMessage-id1}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Messages Delete Replies"
					]
				}
			}
		},
		{
			"displayName": "If Match",
			"name": "If-Match",
			"description": "ETag",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"If-Match": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Messages Delete Replies"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/joinedTeams/{team-id}/primaryChannel/messages/{chatMessage-id}/replies/{chatMessage-id1}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Messages Get Replies"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Messages Get Replies"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Messages Get Replies"
					]
				}
			}
		},
		{
			"displayName": "PATCH /users/{user-id}/joinedTeams/{team-id}/primaryChannel/messages/{chatMessage-id}/replies/{chatMessage-id1}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Messages Update Replies"
					]
				}
			}
		},
		{
			"displayName": "PATCH /users/{user-id}/joinedTeams/{team-id}/primaryChannel/messages/{chatMessage-id}/replies/{chatMessage-id1}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Messages Update Replies"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/joinedTeams/{team-id}/primaryChannel/messages/{chatMessage-id}/replies/{chatMessage-id1}/hostedContents",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Messages Replies List Hosted Contents"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "%24top",
			"description": "Show only the first n items",
			"default": 50,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$top",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Messages Replies List Hosted Contents"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "%24skip",
			"description": "Skip the first n items",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$skip",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Messages Replies List Hosted Contents"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "%24search",
			"description": "Search items by search phrases",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$search",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Messages Replies List Hosted Contents"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "%24filter",
			"description": "Filter items by property values",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Messages Replies List Hosted Contents"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "%24count",
			"description": "Include count of items",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "$count",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Messages Replies List Hosted Contents"
					]
				}
			}
		},
		{
			"displayName": "Orderby",
			"name": "%24orderby",
			"description": "Order items by property values",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$orderby",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Messages Replies List Hosted Contents"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Messages Replies List Hosted Contents"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Messages Replies List Hosted Contents"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/joinedTeams/{team-id}/primaryChannel/messages/{chatMessage-id}/replies/{chatMessage-id1}/hostedContents",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Messages Replies Create Hosted Contents"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/joinedTeams/{team-id}/primaryChannel/messages/{chatMessage-id}/replies/{chatMessage-id1}/hostedContents<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Messages Replies Create Hosted Contents"
					]
				}
			}
		},
		{
			"displayName": "DELETE /users/{user-id}/joinedTeams/{team-id}/primaryChannel/messages/{chatMessage-id}/replies/{chatMessage-id1}/hostedContents/{chatMessageHostedContent-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Messages Replies Delete Hosted Contents"
					]
				}
			}
		},
		{
			"displayName": "If Match",
			"name": "If-Match",
			"description": "ETag",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"If-Match": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Messages Replies Delete Hosted Contents"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/joinedTeams/{team-id}/primaryChannel/messages/{chatMessage-id}/replies/{chatMessage-id1}/hostedContents/{chatMessageHostedContent-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Messages Replies Get Hosted Contents"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Messages Replies Get Hosted Contents"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Messages Replies Get Hosted Contents"
					]
				}
			}
		},
		{
			"displayName": "PATCH /users/{user-id}/joinedTeams/{team-id}/primaryChannel/messages/{chatMessage-id}/replies/{chatMessage-id1}/hostedContents/{chatMessageHostedContent-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Messages Replies Update Hosted Contents"
					]
				}
			}
		},
		{
			"displayName": "PATCH /users/{user-id}/joinedTeams/{team-id}/primaryChannel/messages/{chatMessage-id}/replies/{chatMessage-id1}/hostedContents/{chatMessageHostedContent-id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Messages Replies Update Hosted Contents"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/joinedTeams/{team-id}/primaryChannel/sharedWithTeams",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel List Shared With Teams"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "%24top",
			"description": "Show only the first n items",
			"default": 50,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$top",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel List Shared With Teams"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "%24skip",
			"description": "Skip the first n items",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$skip",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel List Shared With Teams"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "%24search",
			"description": "Search items by search phrases",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$search",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel List Shared With Teams"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "%24filter",
			"description": "Filter items by property values",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel List Shared With Teams"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "%24count",
			"description": "Include count of items",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "$count",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel List Shared With Teams"
					]
				}
			}
		},
		{
			"displayName": "Orderby",
			"name": "%24orderby",
			"description": "Order items by property values",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$orderby",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel List Shared With Teams"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel List Shared With Teams"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel List Shared With Teams"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/joinedTeams/{team-id}/primaryChannel/sharedWithTeams",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Create Shared With Teams"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/joinedTeams/{team-id}/primaryChannel/sharedWithTeams<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Create Shared With Teams"
					]
				}
			}
		},
		{
			"displayName": "DELETE /users/{user-id}/joinedTeams/{team-id}/primaryChannel/sharedWithTeams/{sharedWithChannelTeamInfo-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Delete Shared With Teams"
					]
				}
			}
		},
		{
			"displayName": "If Match",
			"name": "If-Match",
			"description": "ETag",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"If-Match": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Delete Shared With Teams"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/joinedTeams/{team-id}/primaryChannel/sharedWithTeams/{sharedWithChannelTeamInfo-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Get Shared With Teams"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Get Shared With Teams"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Get Shared With Teams"
					]
				}
			}
		},
		{
			"displayName": "PATCH /users/{user-id}/joinedTeams/{team-id}/primaryChannel/sharedWithTeams/{sharedWithChannelTeamInfo-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Update Shared With Teams"
					]
				}
			}
		},
		{
			"displayName": "PATCH /users/{user-id}/joinedTeams/{team-id}/primaryChannel/sharedWithTeams/{sharedWithChannelTeamInfo-id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Update Shared With Teams"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/joinedTeams/{team-id}/primaryChannel/sharedWithTeams/{sharedWithChannelTeamInfo-id}/allowedMembers",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Shared With Teams List Allowed Members"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "%24top",
			"description": "Show only the first n items",
			"default": 50,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$top",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Shared With Teams List Allowed Members"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "%24skip",
			"description": "Skip the first n items",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$skip",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Shared With Teams List Allowed Members"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "%24search",
			"description": "Search items by search phrases",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$search",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Shared With Teams List Allowed Members"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "%24filter",
			"description": "Filter items by property values",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Shared With Teams List Allowed Members"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "%24count",
			"description": "Include count of items",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "$count",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Shared With Teams List Allowed Members"
					]
				}
			}
		},
		{
			"displayName": "Orderby",
			"name": "%24orderby",
			"description": "Order items by property values",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$orderby",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Shared With Teams List Allowed Members"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Shared With Teams List Allowed Members"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Shared With Teams List Allowed Members"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/joinedTeams/{team-id}/primaryChannel/sharedWithTeams/{sharedWithChannelTeamInfo-id}/allowedMembers/{conversationMember-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Shared With Teams Get Allowed Members"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Shared With Teams Get Allowed Members"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Shared With Teams Get Allowed Members"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/joinedTeams/{team-id}/primaryChannel/tabs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel List Tabs"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "%24top",
			"description": "Show only the first n items",
			"default": 50,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$top",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel List Tabs"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "%24skip",
			"description": "Skip the first n items",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$skip",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel List Tabs"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "%24search",
			"description": "Search items by search phrases",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$search",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel List Tabs"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "%24filter",
			"description": "Filter items by property values",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel List Tabs"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "%24count",
			"description": "Include count of items",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "$count",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel List Tabs"
					]
				}
			}
		},
		{
			"displayName": "Orderby",
			"name": "%24orderby",
			"description": "Order items by property values",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$orderby",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel List Tabs"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel List Tabs"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel List Tabs"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/joinedTeams/{team-id}/primaryChannel/tabs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Create Tabs"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/joinedTeams/{team-id}/primaryChannel/tabs<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Create Tabs"
					]
				}
			}
		},
		{
			"displayName": "DELETE /users/{user-id}/joinedTeams/{team-id}/primaryChannel/tabs/{teamsTab-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Delete Tabs"
					]
				}
			}
		},
		{
			"displayName": "If Match",
			"name": "If-Match",
			"description": "ETag",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"If-Match": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Delete Tabs"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/joinedTeams/{team-id}/primaryChannel/tabs/{teamsTab-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Get Tabs"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Get Tabs"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Get Tabs"
					]
				}
			}
		},
		{
			"displayName": "PATCH /users/{user-id}/joinedTeams/{team-id}/primaryChannel/tabs/{teamsTab-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Update Tabs"
					]
				}
			}
		},
		{
			"displayName": "PATCH /users/{user-id}/joinedTeams/{team-id}/primaryChannel/tabs/{teamsTab-id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Update Tabs"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/joinedTeams/{team-id}/primaryChannel/tabs/{teamsTab-id}/teamsApp",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Tabs Get Teams App"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Tabs Get Teams App"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Primary Channel Tabs Get Teams App"
					]
				}
			}
		},
		{
			"displayName": "DELETE /users/{user-id}/joinedTeams/{team-id}/schedule",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Delete Schedule"
					]
				}
			}
		},
		{
			"displayName": "If Match",
			"name": "If-Match",
			"description": "ETag",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"If-Match": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Delete Schedule"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/joinedTeams/{team-id}/schedule",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Get Schedule"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Get Schedule"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Get Schedule"
					]
				}
			}
		},
		{
			"displayName": "PUT /users/{user-id}/joinedTeams/{team-id}/schedule",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Update Schedule"
					]
				}
			}
		},
		{
			"displayName": "PUT /users/{user-id}/joinedTeams/{team-id}/schedule<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Update Schedule"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/joinedTeams/{team-id}/schedule/offerShiftRequests",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule List Offer Shift Requests"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "%24top",
			"description": "Show only the first n items",
			"default": 50,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$top",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule List Offer Shift Requests"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "%24skip",
			"description": "Skip the first n items",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$skip",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule List Offer Shift Requests"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "%24search",
			"description": "Search items by search phrases",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$search",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule List Offer Shift Requests"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "%24filter",
			"description": "Filter items by property values",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule List Offer Shift Requests"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "%24count",
			"description": "Include count of items",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "$count",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule List Offer Shift Requests"
					]
				}
			}
		},
		{
			"displayName": "Orderby",
			"name": "%24orderby",
			"description": "Order items by property values",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$orderby",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule List Offer Shift Requests"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule List Offer Shift Requests"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule List Offer Shift Requests"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/joinedTeams/{team-id}/schedule/offerShiftRequests",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule Create Offer Shift Requests"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/joinedTeams/{team-id}/schedule/offerShiftRequests<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule Create Offer Shift Requests"
					]
				}
			}
		},
		{
			"displayName": "DELETE /users/{user-id}/joinedTeams/{team-id}/schedule/offerShiftRequests/{offerShiftRequest-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule Delete Offer Shift Requests"
					]
				}
			}
		},
		{
			"displayName": "If Match",
			"name": "If-Match",
			"description": "ETag",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"If-Match": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule Delete Offer Shift Requests"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/joinedTeams/{team-id}/schedule/offerShiftRequests/{offerShiftRequest-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule Get Offer Shift Requests"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule Get Offer Shift Requests"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule Get Offer Shift Requests"
					]
				}
			}
		},
		{
			"displayName": "PATCH /users/{user-id}/joinedTeams/{team-id}/schedule/offerShiftRequests/{offerShiftRequest-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule Update Offer Shift Requests"
					]
				}
			}
		},
		{
			"displayName": "PATCH /users/{user-id}/joinedTeams/{team-id}/schedule/offerShiftRequests/{offerShiftRequest-id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule Update Offer Shift Requests"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/joinedTeams/{team-id}/schedule/openShiftChangeRequests",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule List Open Shift Change Requests"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "%24top",
			"description": "Show only the first n items",
			"default": 50,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$top",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule List Open Shift Change Requests"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "%24skip",
			"description": "Skip the first n items",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$skip",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule List Open Shift Change Requests"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "%24search",
			"description": "Search items by search phrases",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$search",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule List Open Shift Change Requests"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "%24filter",
			"description": "Filter items by property values",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule List Open Shift Change Requests"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "%24count",
			"description": "Include count of items",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "$count",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule List Open Shift Change Requests"
					]
				}
			}
		},
		{
			"displayName": "Orderby",
			"name": "%24orderby",
			"description": "Order items by property values",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$orderby",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule List Open Shift Change Requests"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule List Open Shift Change Requests"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule List Open Shift Change Requests"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/joinedTeams/{team-id}/schedule/openShiftChangeRequests",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule Create Open Shift Change Requests"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/joinedTeams/{team-id}/schedule/openShiftChangeRequests<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule Create Open Shift Change Requests"
					]
				}
			}
		},
		{
			"displayName": "DELETE /users/{user-id}/joinedTeams/{team-id}/schedule/openShiftChangeRequests/{openShiftChangeRequest-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule Delete Open Shift Change Requests"
					]
				}
			}
		},
		{
			"displayName": "If Match",
			"name": "If-Match",
			"description": "ETag",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"If-Match": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule Delete Open Shift Change Requests"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/joinedTeams/{team-id}/schedule/openShiftChangeRequests/{openShiftChangeRequest-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule Get Open Shift Change Requests"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule Get Open Shift Change Requests"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule Get Open Shift Change Requests"
					]
				}
			}
		},
		{
			"displayName": "PATCH /users/{user-id}/joinedTeams/{team-id}/schedule/openShiftChangeRequests/{openShiftChangeRequest-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule Update Open Shift Change Requests"
					]
				}
			}
		},
		{
			"displayName": "PATCH /users/{user-id}/joinedTeams/{team-id}/schedule/openShiftChangeRequests/{openShiftChangeRequest-id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule Update Open Shift Change Requests"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/joinedTeams/{team-id}/schedule/openShifts",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule List Open Shifts"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "%24top",
			"description": "Show only the first n items",
			"default": 50,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$top",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule List Open Shifts"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "%24skip",
			"description": "Skip the first n items",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$skip",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule List Open Shifts"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "%24search",
			"description": "Search items by search phrases",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$search",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule List Open Shifts"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "%24filter",
			"description": "Filter items by property values",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule List Open Shifts"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "%24count",
			"description": "Include count of items",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "$count",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule List Open Shifts"
					]
				}
			}
		},
		{
			"displayName": "Orderby",
			"name": "%24orderby",
			"description": "Order items by property values",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$orderby",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule List Open Shifts"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule List Open Shifts"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule List Open Shifts"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/joinedTeams/{team-id}/schedule/openShifts",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule Create Open Shifts"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/joinedTeams/{team-id}/schedule/openShifts<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule Create Open Shifts"
					]
				}
			}
		},
		{
			"displayName": "DELETE /users/{user-id}/joinedTeams/{team-id}/schedule/openShifts/{openShift-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule Delete Open Shifts"
					]
				}
			}
		},
		{
			"displayName": "If Match",
			"name": "If-Match",
			"description": "ETag",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"If-Match": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule Delete Open Shifts"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/joinedTeams/{team-id}/schedule/openShifts/{openShift-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule Get Open Shifts"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule Get Open Shifts"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule Get Open Shifts"
					]
				}
			}
		},
		{
			"displayName": "PATCH /users/{user-id}/joinedTeams/{team-id}/schedule/openShifts/{openShift-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule Update Open Shifts"
					]
				}
			}
		},
		{
			"displayName": "PATCH /users/{user-id}/joinedTeams/{team-id}/schedule/openShifts/{openShift-id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule Update Open Shifts"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/joinedTeams/{team-id}/schedule/schedulingGroups",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule List Scheduling Groups"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "%24top",
			"description": "Show only the first n items",
			"default": 50,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$top",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule List Scheduling Groups"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "%24skip",
			"description": "Skip the first n items",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$skip",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule List Scheduling Groups"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "%24search",
			"description": "Search items by search phrases",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$search",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule List Scheduling Groups"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "%24filter",
			"description": "Filter items by property values",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule List Scheduling Groups"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "%24count",
			"description": "Include count of items",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "$count",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule List Scheduling Groups"
					]
				}
			}
		},
		{
			"displayName": "Orderby",
			"name": "%24orderby",
			"description": "Order items by property values",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$orderby",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule List Scheduling Groups"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule List Scheduling Groups"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/joinedTeams/{team-id}/schedule/schedulingGroups",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule Create Scheduling Groups"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/joinedTeams/{team-id}/schedule/schedulingGroups<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule Create Scheduling Groups"
					]
				}
			}
		},
		{
			"displayName": "DELETE /users/{user-id}/joinedTeams/{team-id}/schedule/schedulingGroups/{schedulingGroup-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule Delete Scheduling Groups"
					]
				}
			}
		},
		{
			"displayName": "If Match",
			"name": "If-Match",
			"description": "ETag",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"If-Match": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule Delete Scheduling Groups"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/joinedTeams/{team-id}/schedule/schedulingGroups/{schedulingGroup-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule Get Scheduling Groups"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule Get Scheduling Groups"
					]
				}
			}
		},
		{
			"displayName": "PATCH /users/{user-id}/joinedTeams/{team-id}/schedule/schedulingGroups/{schedulingGroup-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule Update Scheduling Groups"
					]
				}
			}
		},
		{
			"displayName": "PATCH /users/{user-id}/joinedTeams/{team-id}/schedule/schedulingGroups/{schedulingGroup-id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule Update Scheduling Groups"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/joinedTeams/{team-id}/schedule/shifts",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule List Shifts"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "%24top",
			"description": "Show only the first n items",
			"default": 50,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$top",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule List Shifts"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "%24skip",
			"description": "Skip the first n items",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$skip",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule List Shifts"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "%24search",
			"description": "Search items by search phrases",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$search",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule List Shifts"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "%24filter",
			"description": "Filter items by property values",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule List Shifts"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "%24count",
			"description": "Include count of items",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "$count",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule List Shifts"
					]
				}
			}
		},
		{
			"displayName": "Orderby",
			"name": "%24orderby",
			"description": "Order items by property values",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$orderby",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule List Shifts"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule List Shifts"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/joinedTeams/{team-id}/schedule/shifts",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule Create Shifts"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/joinedTeams/{team-id}/schedule/shifts<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule Create Shifts"
					]
				}
			}
		},
		{
			"displayName": "DELETE /users/{user-id}/joinedTeams/{team-id}/schedule/shifts/{shift-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule Delete Shifts"
					]
				}
			}
		},
		{
			"displayName": "If Match",
			"name": "If-Match",
			"description": "ETag",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"If-Match": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule Delete Shifts"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/joinedTeams/{team-id}/schedule/shifts/{shift-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule Get Shifts"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule Get Shifts"
					]
				}
			}
		},
		{
			"displayName": "PATCH /users/{user-id}/joinedTeams/{team-id}/schedule/shifts/{shift-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule Update Shifts"
					]
				}
			}
		},
		{
			"displayName": "PATCH /users/{user-id}/joinedTeams/{team-id}/schedule/shifts/{shift-id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule Update Shifts"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/joinedTeams/{team-id}/schedule/swapShiftsChangeRequests",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule List Swap Shifts Change Requests"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "%24top",
			"description": "Show only the first n items",
			"default": 50,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$top",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule List Swap Shifts Change Requests"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "%24skip",
			"description": "Skip the first n items",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$skip",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule List Swap Shifts Change Requests"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "%24search",
			"description": "Search items by search phrases",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$search",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule List Swap Shifts Change Requests"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "%24filter",
			"description": "Filter items by property values",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule List Swap Shifts Change Requests"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "%24count",
			"description": "Include count of items",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "$count",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule List Swap Shifts Change Requests"
					]
				}
			}
		},
		{
			"displayName": "Orderby",
			"name": "%24orderby",
			"description": "Order items by property values",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$orderby",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule List Swap Shifts Change Requests"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule List Swap Shifts Change Requests"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule List Swap Shifts Change Requests"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/joinedTeams/{team-id}/schedule/swapShiftsChangeRequests",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule Create Swap Shifts Change Requests"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/joinedTeams/{team-id}/schedule/swapShiftsChangeRequests<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule Create Swap Shifts Change Requests"
					]
				}
			}
		},
		{
			"displayName": "DELETE /users/{user-id}/joinedTeams/{team-id}/schedule/swapShiftsChangeRequests/{swapShiftsChangeRequest-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule Delete Swap Shifts Change Requests"
					]
				}
			}
		},
		{
			"displayName": "If Match",
			"name": "If-Match",
			"description": "ETag",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"If-Match": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule Delete Swap Shifts Change Requests"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/joinedTeams/{team-id}/schedule/swapShiftsChangeRequests/{swapShiftsChangeRequest-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule Get Swap Shifts Change Requests"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule Get Swap Shifts Change Requests"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule Get Swap Shifts Change Requests"
					]
				}
			}
		},
		{
			"displayName": "PATCH /users/{user-id}/joinedTeams/{team-id}/schedule/swapShiftsChangeRequests/{swapShiftsChangeRequest-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule Update Swap Shifts Change Requests"
					]
				}
			}
		},
		{
			"displayName": "PATCH /users/{user-id}/joinedTeams/{team-id}/schedule/swapShiftsChangeRequests/{swapShiftsChangeRequest-id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule Update Swap Shifts Change Requests"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/joinedTeams/{team-id}/schedule/timeOffReasons",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule List Time Off Reasons"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "%24top",
			"description": "Show only the first n items",
			"default": 50,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$top",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule List Time Off Reasons"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "%24skip",
			"description": "Skip the first n items",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$skip",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule List Time Off Reasons"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "%24search",
			"description": "Search items by search phrases",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$search",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule List Time Off Reasons"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "%24filter",
			"description": "Filter items by property values",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule List Time Off Reasons"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "%24count",
			"description": "Include count of items",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "$count",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule List Time Off Reasons"
					]
				}
			}
		},
		{
			"displayName": "Orderby",
			"name": "%24orderby",
			"description": "Order items by property values",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$orderby",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule List Time Off Reasons"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule List Time Off Reasons"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/joinedTeams/{team-id}/schedule/timeOffReasons",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule Create Time Off Reasons"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/joinedTeams/{team-id}/schedule/timeOffReasons<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule Create Time Off Reasons"
					]
				}
			}
		},
		{
			"displayName": "DELETE /users/{user-id}/joinedTeams/{team-id}/schedule/timeOffReasons/{timeOffReason-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule Delete Time Off Reasons"
					]
				}
			}
		},
		{
			"displayName": "If Match",
			"name": "If-Match",
			"description": "ETag",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"If-Match": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule Delete Time Off Reasons"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/joinedTeams/{team-id}/schedule/timeOffReasons/{timeOffReason-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule Get Time Off Reasons"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule Get Time Off Reasons"
					]
				}
			}
		},
		{
			"displayName": "PATCH /users/{user-id}/joinedTeams/{team-id}/schedule/timeOffReasons/{timeOffReason-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule Update Time Off Reasons"
					]
				}
			}
		},
		{
			"displayName": "PATCH /users/{user-id}/joinedTeams/{team-id}/schedule/timeOffReasons/{timeOffReason-id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule Update Time Off Reasons"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/joinedTeams/{team-id}/schedule/timeOffRequests",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule List Time Off Requests"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "%24top",
			"description": "Show only the first n items",
			"default": 50,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$top",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule List Time Off Requests"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "%24skip",
			"description": "Skip the first n items",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$skip",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule List Time Off Requests"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "%24search",
			"description": "Search items by search phrases",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$search",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule List Time Off Requests"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "%24filter",
			"description": "Filter items by property values",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule List Time Off Requests"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "%24count",
			"description": "Include count of items",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "$count",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule List Time Off Requests"
					]
				}
			}
		},
		{
			"displayName": "Orderby",
			"name": "%24orderby",
			"description": "Order items by property values",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$orderby",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule List Time Off Requests"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule List Time Off Requests"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/joinedTeams/{team-id}/schedule/timeOffRequests",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule Create Time Off Requests"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/joinedTeams/{team-id}/schedule/timeOffRequests<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule Create Time Off Requests"
					]
				}
			}
		},
		{
			"displayName": "DELETE /users/{user-id}/joinedTeams/{team-id}/schedule/timeOffRequests/{timeOffRequest-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule Delete Time Off Requests"
					]
				}
			}
		},
		{
			"displayName": "If Match",
			"name": "If-Match",
			"description": "ETag",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"If-Match": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule Delete Time Off Requests"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/joinedTeams/{team-id}/schedule/timeOffRequests/{timeOffRequest-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule Get Time Off Requests"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule Get Time Off Requests"
					]
				}
			}
		},
		{
			"displayName": "PATCH /users/{user-id}/joinedTeams/{team-id}/schedule/timeOffRequests/{timeOffRequest-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule Update Time Off Requests"
					]
				}
			}
		},
		{
			"displayName": "PATCH /users/{user-id}/joinedTeams/{team-id}/schedule/timeOffRequests/{timeOffRequest-id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule Update Time Off Requests"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/joinedTeams/{team-id}/schedule/timesOff",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule List Times Off"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "%24top",
			"description": "Show only the first n items",
			"default": 50,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$top",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule List Times Off"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "%24skip",
			"description": "Skip the first n items",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$skip",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule List Times Off"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "%24search",
			"description": "Search items by search phrases",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$search",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule List Times Off"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "%24filter",
			"description": "Filter items by property values",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule List Times Off"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "%24count",
			"description": "Include count of items",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "$count",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule List Times Off"
					]
				}
			}
		},
		{
			"displayName": "Orderby",
			"name": "%24orderby",
			"description": "Order items by property values",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$orderby",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule List Times Off"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule List Times Off"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/joinedTeams/{team-id}/schedule/timesOff",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule Create Times Off"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/joinedTeams/{team-id}/schedule/timesOff<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule Create Times Off"
					]
				}
			}
		},
		{
			"displayName": "DELETE /users/{user-id}/joinedTeams/{team-id}/schedule/timesOff/{timeOff-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule Delete Times Off"
					]
				}
			}
		},
		{
			"displayName": "If Match",
			"name": "If-Match",
			"description": "ETag",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"If-Match": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule Delete Times Off"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/joinedTeams/{team-id}/schedule/timesOff/{timeOff-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule Get Times Off"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule Get Times Off"
					]
				}
			}
		},
		{
			"displayName": "PATCH /users/{user-id}/joinedTeams/{team-id}/schedule/timesOff/{timeOff-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule Update Times Off"
					]
				}
			}
		},
		{
			"displayName": "PATCH /users/{user-id}/joinedTeams/{team-id}/schedule/timesOff/{timeOff-id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Schedule Update Times Off"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/joinedTeams/{team-id}/tags",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams List Tags"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "%24top",
			"description": "Show only the first n items",
			"default": 50,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$top",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams List Tags"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "%24skip",
			"description": "Skip the first n items",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$skip",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams List Tags"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "%24search",
			"description": "Search items by search phrases",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$search",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams List Tags"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "%24filter",
			"description": "Filter items by property values",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams List Tags"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "%24count",
			"description": "Include count of items",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "$count",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams List Tags"
					]
				}
			}
		},
		{
			"displayName": "Orderby",
			"name": "%24orderby",
			"description": "Order items by property values",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$orderby",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams List Tags"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams List Tags"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams List Tags"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/joinedTeams/{team-id}/tags",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Create Tags"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/joinedTeams/{team-id}/tags<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Create Tags"
					]
				}
			}
		},
		{
			"displayName": "DELETE /users/{user-id}/joinedTeams/{team-id}/tags/{teamworkTag-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Delete Tags"
					]
				}
			}
		},
		{
			"displayName": "If Match",
			"name": "If-Match",
			"description": "ETag",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"If-Match": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Delete Tags"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/joinedTeams/{team-id}/tags/{teamworkTag-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Get Tags"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Get Tags"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Get Tags"
					]
				}
			}
		},
		{
			"displayName": "PATCH /users/{user-id}/joinedTeams/{team-id}/tags/{teamworkTag-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Update Tags"
					]
				}
			}
		},
		{
			"displayName": "PATCH /users/{user-id}/joinedTeams/{team-id}/tags/{teamworkTag-id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Update Tags"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/joinedTeams/{team-id}/tags/{teamworkTag-id}/members",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Tags List Members"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "%24top",
			"description": "Show only the first n items",
			"default": 50,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$top",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Tags List Members"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "%24skip",
			"description": "Skip the first n items",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$skip",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Tags List Members"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "%24search",
			"description": "Search items by search phrases",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$search",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Tags List Members"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "%24filter",
			"description": "Filter items by property values",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Tags List Members"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "%24count",
			"description": "Include count of items",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "$count",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Tags List Members"
					]
				}
			}
		},
		{
			"displayName": "Orderby",
			"name": "%24orderby",
			"description": "Order items by property values",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$orderby",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Tags List Members"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Tags List Members"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Tags List Members"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/joinedTeams/{team-id}/tags/{teamworkTag-id}/members",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Tags Create Members"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/joinedTeams/{team-id}/tags/{teamworkTag-id}/members<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Tags Create Members"
					]
				}
			}
		},
		{
			"displayName": "DELETE /users/{user-id}/joinedTeams/{team-id}/tags/{teamworkTag-id}/members/{teamworkTagMember-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Tags Delete Members"
					]
				}
			}
		},
		{
			"displayName": "If Match",
			"name": "If-Match",
			"description": "ETag",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"If-Match": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Tags Delete Members"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/joinedTeams/{team-id}/tags/{teamworkTag-id}/members/{teamworkTagMember-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Tags Get Members"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Tags Get Members"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Tags Get Members"
					]
				}
			}
		},
		{
			"displayName": "PATCH /users/{user-id}/joinedTeams/{team-id}/tags/{teamworkTag-id}/members/{teamworkTagMember-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Tags Update Members"
					]
				}
			}
		},
		{
			"displayName": "PATCH /users/{user-id}/joinedTeams/{team-id}/tags/{teamworkTag-id}/members/{teamworkTagMember-id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Tags Update Members"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/joinedTeams/{team-id}/template",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Get Template"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Get Template"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Team"
					],
					"operation": [
						"Users Joined Teams Get Template"
					]
				}
			}
		},
];
