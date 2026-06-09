import type { INodeProperties } from 'n8n-workflow';

export const usersActionsDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					]
				}
			},
			"options": [
				{
					"name": "Users Get Available Extension Properties",
					"value": "Users Get Available Extension Properties",
					"action": "Invoke action getAvailableExtensionProperties",
					"description": "Return all directory extension definitions that have been registered in a directory, including through multi-tenant apps. The following entities support extension properties:\n+ user\n+ group\n+ administrativeUnit\n+ application\n+ device\n+ organization",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/microsoft.graph.getAvailableExtensionProperties"
						}
					}
				},
				{
					"name": "Users Get By Ids",
					"value": "Users Get By Ids",
					"action": "Invoke action getByIds",
					"description": "Return the directory objects specified in a list of IDs. Some common uses for this function are to:",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/microsoft.graph.getByIds"
						}
					}
				},
				{
					"name": "Users Validate Properties",
					"value": "Users Validate Properties",
					"action": "Invoke action validateProperties",
					"description": "Validate that a Microsoft 365 group's display name or mail nickname complies with naming policies.  Clients can use this API to determine whether a display name or mail nickname is valid before trying to create a Microsoft 365 group. To validate the properties of an existing group, use the group: validateProperties function. The following policy validations are performed for the display name and mail nickname properties:\n1. Validate the prefix and suffix naming policy\n2. Validate the custom banned words policy\n3. Validate that the mail nickname is unique This API only returns the first validation failure that is encountered. If the properties fail multiple validations, only the first validation failure is returned. However, you can validate both the mail nickname and the display name and receive a collection of validation errors if you are only validating the prefix and suffix naming policy. To learn more about configuring naming policies, see Configure naming policy.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/microsoft.graph.validateProperties"
						}
					}
				},
				{
					"name": "Users User Authentication Methods Authentication Method Reset Password",
					"value": "Users User Authentication Methods Authentication Method Reset Password",
					"action": "Invoke action resetPassword",
					"description": "Invoke action resetPassword",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/authentication/methods/{{$parameter[\"authenticationMethod-id\"]}}/microsoft.graph.resetPassword"
						}
					}
				},
				{
					"name": "Users User Authentication Phone Methods Phone Authentication Method Disable Sms Sign In",
					"value": "Users User Authentication Phone Methods Phone Authentication Method Disable Sms Sign In",
					"action": "Invoke action disableSmsSignIn",
					"description": "Disable SMS sign-in for an existing `mobile` phone number registered to a user. The number will no longer be available for SMS sign-in, which can prevent your user from signing in.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/authentication/phoneMethods/{{$parameter[\"phoneAuthenticationMethod-id\"]}}/microsoft.graph.disableSmsSignIn"
						}
					}
				},
				{
					"name": "Users User Authentication Phone Methods Phone Authentication Method Enable Sms Sign In",
					"value": "Users User Authentication Phone Methods Phone Authentication Method Enable Sms Sign In",
					"action": "Invoke action enableSmsSignIn",
					"description": "Enable SMS sign-in for an existing `mobile` phone number registered to a user. To be successfully enabled:",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/authentication/phoneMethods/{{$parameter[\"phoneAuthenticationMethod-id\"]}}/microsoft.graph.enableSmsSignIn"
						}
					}
				},
				{
					"name": "Users User Calendar Calendar View Event Attachments Create Upload Session",
					"value": "Users User Calendar Calendar View Event Attachments Create Upload Session",
					"action": "Invoke action createUploadSession",
					"description": "Create an upload session that allows an app to iteratively upload ranges of a file, so as to attach the file to the specified Outlook item. The item can be a message or event. Use this approach to attach a file if the file size is between 3 MB and 150 MB. To attach a file that's smaller than 3 MB, do a `POST` operation on the **attachments** navigation property of the Outlook item; see how to do this for a message or for an event.  As part of the response, this action returns an upload URL that you can use in subsequent sequential `PUT` queries. Request headers for each `PUT` operation let you specify the exact range of bytes to be uploaded. This allows transfer to be resumed, in case the network connection is dropped during upload.  The following are the steps to attach a file to an Outlook item using an upload session: See attach large files to Outlook messages or events for an example.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendar/calendarView/{{$parameter[\"event-id\"]}}/attachments/microsoft.graph.createUploadSession"
						}
					}
				},
				{
					"name": "Users User Calendar Calendar View Event Instances Event Attachments Create Upload Session",
					"value": "Users User Calendar Calendar View Event Instances Event Attachments Create Upload Session",
					"action": "Invoke action createUploadSession",
					"description": "Create an upload session that allows an app to iteratively upload ranges of a file, so as to attach the file to the specified Outlook item. The item can be a message or event. Use this approach to attach a file if the file size is between 3 MB and 150 MB. To attach a file that's smaller than 3 MB, do a `POST` operation on the **attachments** navigation property of the Outlook item; see how to do this for a message or for an event.  As part of the response, this action returns an upload URL that you can use in subsequent sequential `PUT` queries. Request headers for each `PUT` operation let you specify the exact range of bytes to be uploaded. This allows transfer to be resumed, in case the network connection is dropped during upload.  The following are the steps to attach a file to an Outlook item using an upload session: See attach large files to Outlook messages or events for an example.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendar/calendarView/{{$parameter[\"event-id\"]}}/instances/{{$parameter[\"event-id1\"]}}/attachments/microsoft.graph.createUploadSession"
						}
					}
				},
				{
					"name": "Users User Calendar Calendar View Event Instances Event Accept",
					"value": "Users User Calendar Calendar View Event Instances Event Accept",
					"action": "Invoke action accept",
					"description": "Accept the specified event in a user calendar.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendar/calendarView/{{$parameter[\"event-id\"]}}/instances/{{$parameter[\"event-id1\"]}}/microsoft.graph.accept"
						}
					}
				},
				{
					"name": "Users User Calendar Calendar View Event Instances Event Cancel",
					"value": "Users User Calendar Calendar View Event Instances Event Cancel",
					"action": "Invoke action cancel",
					"description": "This action allows the organizer of a meeting to send a cancellation message and cancel the event.  The action moves the event to the Deleted Items folder. The organizer can also cancel an occurrence of a recurring meeting \nby providing the occurrence event ID. An attendee calling this action gets an error (HTTP 400 Bad Request), with the following\nerror message: 'Your request can't be completed. You need to be an organizer to cancel a meeting.' This action differs from Delete in that **Cancel** is available to only the organizer, and lets\nthe organizer send a custom message to the attendees about the cancellation.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendar/calendarView/{{$parameter[\"event-id\"]}}/instances/{{$parameter[\"event-id1\"]}}/microsoft.graph.cancel"
						}
					}
				},
				{
					"name": "Users User Calendar Calendar View Event Instances Event Decline",
					"value": "Users User Calendar Calendar View Event Instances Event Decline",
					"action": "Invoke action decline",
					"description": "Decline invitation to the specified event in a user calendar. If the event allows proposals for new times, on declining the event, an invitee can choose to suggest an alternative time by including the **proposedNewTime** parameter. For more information on how to propose a time, and how to receive and accept a new time proposal, see Propose new meeting times.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendar/calendarView/{{$parameter[\"event-id\"]}}/instances/{{$parameter[\"event-id1\"]}}/microsoft.graph.decline"
						}
					}
				},
				{
					"name": "Users User Calendar Calendar View Event Instances Event Dismiss Reminder",
					"value": "Users User Calendar Calendar View Event Instances Event Dismiss Reminder",
					"action": "Invoke action dismissReminder",
					"description": "Dismiss a reminder that has been triggered for an event in a user calendar.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendar/calendarView/{{$parameter[\"event-id\"]}}/instances/{{$parameter[\"event-id1\"]}}/microsoft.graph.dismissReminder"
						}
					}
				},
				{
					"name": "Users User Calendar Calendar View Event Instances Event Forward",
					"value": "Users User Calendar Calendar View Event Instances Event Forward",
					"action": "Invoke action forward",
					"description": "This action allows the organizer or attendee of a meeting event to forward the \nmeeting request to a new recipient.  If the meeting event is forwarded from an attendee's Microsoft 365 mailbox to another recipient, this action \nalso sends a message to notify the organizer of the forwarding, and adds the recipient to the organizer's \ncopy of the meeting event. This convenience is not available when forwarding from an Outlook.com account.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendar/calendarView/{{$parameter[\"event-id\"]}}/instances/{{$parameter[\"event-id1\"]}}/microsoft.graph.forward"
						}
					}
				},
				{
					"name": "Users User Calendar Calendar View Event Instances Event Snooze Reminder",
					"value": "Users User Calendar Calendar View Event Instances Event Snooze Reminder",
					"action": "Invoke action snoozeReminder",
					"description": "Postpone a reminder for an event in a user calendar until a new time.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendar/calendarView/{{$parameter[\"event-id\"]}}/instances/{{$parameter[\"event-id1\"]}}/microsoft.graph.snoozeReminder"
						}
					}
				},
				{
					"name": "Users User Calendar Calendar View Event Instances Event Tentatively Accept",
					"value": "Users User Calendar Calendar View Event Instances Event Tentatively Accept",
					"action": "Invoke action tentativelyAccept",
					"description": "Tentatively accept the specified event in a user calendar. If the event allows proposals for new times, on responding tentative to the event, an invitee can choose to suggest an alternative time by including the **proposedNewTime** parameter. For more information on how to propose a time, and how to receive and accept a new time proposal, see Propose new meeting times.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendar/calendarView/{{$parameter[\"event-id\"]}}/instances/{{$parameter[\"event-id1\"]}}/microsoft.graph.tentativelyAccept"
						}
					}
				},
				{
					"name": "Users User Calendar Calendar View Event Accept",
					"value": "Users User Calendar Calendar View Event Accept",
					"action": "Invoke action accept",
					"description": "Accept the specified event in a user calendar.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendar/calendarView/{{$parameter[\"event-id\"]}}/microsoft.graph.accept"
						}
					}
				},
				{
					"name": "Users User Calendar Calendar View Event Cancel",
					"value": "Users User Calendar Calendar View Event Cancel",
					"action": "Invoke action cancel",
					"description": "This action allows the organizer of a meeting to send a cancellation message and cancel the event.  The action moves the event to the Deleted Items folder. The organizer can also cancel an occurrence of a recurring meeting \nby providing the occurrence event ID. An attendee calling this action gets an error (HTTP 400 Bad Request), with the following\nerror message: 'Your request can't be completed. You need to be an organizer to cancel a meeting.' This action differs from Delete in that **Cancel** is available to only the organizer, and lets\nthe organizer send a custom message to the attendees about the cancellation.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendar/calendarView/{{$parameter[\"event-id\"]}}/microsoft.graph.cancel"
						}
					}
				},
				{
					"name": "Users User Calendar Calendar View Event Decline",
					"value": "Users User Calendar Calendar View Event Decline",
					"action": "Invoke action decline",
					"description": "Decline invitation to the specified event in a user calendar. If the event allows proposals for new times, on declining the event, an invitee can choose to suggest an alternative time by including the **proposedNewTime** parameter. For more information on how to propose a time, and how to receive and accept a new time proposal, see Propose new meeting times.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendar/calendarView/{{$parameter[\"event-id\"]}}/microsoft.graph.decline"
						}
					}
				},
				{
					"name": "Users User Calendar Calendar View Event Dismiss Reminder",
					"value": "Users User Calendar Calendar View Event Dismiss Reminder",
					"action": "Invoke action dismissReminder",
					"description": "Dismiss a reminder that has been triggered for an event in a user calendar.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendar/calendarView/{{$parameter[\"event-id\"]}}/microsoft.graph.dismissReminder"
						}
					}
				},
				{
					"name": "Users User Calendar Calendar View Event Forward",
					"value": "Users User Calendar Calendar View Event Forward",
					"action": "Invoke action forward",
					"description": "This action allows the organizer or attendee of a meeting event to forward the \nmeeting request to a new recipient.  If the meeting event is forwarded from an attendee's Microsoft 365 mailbox to another recipient, this action \nalso sends a message to notify the organizer of the forwarding, and adds the recipient to the organizer's \ncopy of the meeting event. This convenience is not available when forwarding from an Outlook.com account.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendar/calendarView/{{$parameter[\"event-id\"]}}/microsoft.graph.forward"
						}
					}
				},
				{
					"name": "Users User Calendar Calendar View Event Snooze Reminder",
					"value": "Users User Calendar Calendar View Event Snooze Reminder",
					"action": "Invoke action snoozeReminder",
					"description": "Postpone a reminder for an event in a user calendar until a new time.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendar/calendarView/{{$parameter[\"event-id\"]}}/microsoft.graph.snoozeReminder"
						}
					}
				},
				{
					"name": "Users User Calendar Calendar View Event Tentatively Accept",
					"value": "Users User Calendar Calendar View Event Tentatively Accept",
					"action": "Invoke action tentativelyAccept",
					"description": "Tentatively accept the specified event in a user calendar. If the event allows proposals for new times, on responding tentative to the event, an invitee can choose to suggest an alternative time by including the **proposedNewTime** parameter. For more information on how to propose a time, and how to receive and accept a new time proposal, see Propose new meeting times.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendar/calendarView/{{$parameter[\"event-id\"]}}/microsoft.graph.tentativelyAccept"
						}
					}
				},
				{
					"name": "Users User Calendar Events Event Attachments Create Upload Session",
					"value": "Users User Calendar Events Event Attachments Create Upload Session",
					"action": "Invoke action createUploadSession",
					"description": "Create an upload session that allows an app to iteratively upload ranges of a file, so as to attach the file to the specified Outlook item. The item can be a message or event. Use this approach to attach a file if the file size is between 3 MB and 150 MB. To attach a file that's smaller than 3 MB, do a `POST` operation on the **attachments** navigation property of the Outlook item; see how to do this for a message or for an event.  As part of the response, this action returns an upload URL that you can use in subsequent sequential `PUT` queries. Request headers for each `PUT` operation let you specify the exact range of bytes to be uploaded. This allows transfer to be resumed, in case the network connection is dropped during upload.  The following are the steps to attach a file to an Outlook item using an upload session: See attach large files to Outlook messages or events for an example.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendar/events/{{$parameter[\"event-id\"]}}/attachments/microsoft.graph.createUploadSession"
						}
					}
				},
				{
					"name": "Users User Calendar Events Event Instances Event Attachments Create Upload Session",
					"value": "Users User Calendar Events Event Instances Event Attachments Create Upload Session",
					"action": "Invoke action createUploadSession",
					"description": "Create an upload session that allows an app to iteratively upload ranges of a file, so as to attach the file to the specified Outlook item. The item can be a message or event. Use this approach to attach a file if the file size is between 3 MB and 150 MB. To attach a file that's smaller than 3 MB, do a `POST` operation on the **attachments** navigation property of the Outlook item; see how to do this for a message or for an event.  As part of the response, this action returns an upload URL that you can use in subsequent sequential `PUT` queries. Request headers for each `PUT` operation let you specify the exact range of bytes to be uploaded. This allows transfer to be resumed, in case the network connection is dropped during upload.  The following are the steps to attach a file to an Outlook item using an upload session: See attach large files to Outlook messages or events for an example.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendar/events/{{$parameter[\"event-id\"]}}/instances/{{$parameter[\"event-id1\"]}}/attachments/microsoft.graph.createUploadSession"
						}
					}
				},
				{
					"name": "Users User Calendar Events Event Instances Event Accept",
					"value": "Users User Calendar Events Event Instances Event Accept",
					"action": "Invoke action accept",
					"description": "Accept the specified event in a user calendar.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendar/events/{{$parameter[\"event-id\"]}}/instances/{{$parameter[\"event-id1\"]}}/microsoft.graph.accept"
						}
					}
				},
				{
					"name": "Users User Calendar Events Event Instances Event Cancel",
					"value": "Users User Calendar Events Event Instances Event Cancel",
					"action": "Invoke action cancel",
					"description": "This action allows the organizer of a meeting to send a cancellation message and cancel the event.  The action moves the event to the Deleted Items folder. The organizer can also cancel an occurrence of a recurring meeting \nby providing the occurrence event ID. An attendee calling this action gets an error (HTTP 400 Bad Request), with the following\nerror message: 'Your request can't be completed. You need to be an organizer to cancel a meeting.' This action differs from Delete in that **Cancel** is available to only the organizer, and lets\nthe organizer send a custom message to the attendees about the cancellation.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendar/events/{{$parameter[\"event-id\"]}}/instances/{{$parameter[\"event-id1\"]}}/microsoft.graph.cancel"
						}
					}
				},
				{
					"name": "Users User Calendar Events Event Instances Event Decline",
					"value": "Users User Calendar Events Event Instances Event Decline",
					"action": "Invoke action decline",
					"description": "Decline invitation to the specified event in a user calendar. If the event allows proposals for new times, on declining the event, an invitee can choose to suggest an alternative time by including the **proposedNewTime** parameter. For more information on how to propose a time, and how to receive and accept a new time proposal, see Propose new meeting times.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendar/events/{{$parameter[\"event-id\"]}}/instances/{{$parameter[\"event-id1\"]}}/microsoft.graph.decline"
						}
					}
				},
				{
					"name": "Users User Calendar Events Event Instances Event Dismiss Reminder",
					"value": "Users User Calendar Events Event Instances Event Dismiss Reminder",
					"action": "Invoke action dismissReminder",
					"description": "Dismiss a reminder that has been triggered for an event in a user calendar.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendar/events/{{$parameter[\"event-id\"]}}/instances/{{$parameter[\"event-id1\"]}}/microsoft.graph.dismissReminder"
						}
					}
				},
				{
					"name": "Users User Calendar Events Event Instances Event Forward",
					"value": "Users User Calendar Events Event Instances Event Forward",
					"action": "Invoke action forward",
					"description": "This action allows the organizer or attendee of a meeting event to forward the \nmeeting request to a new recipient.  If the meeting event is forwarded from an attendee's Microsoft 365 mailbox to another recipient, this action \nalso sends a message to notify the organizer of the forwarding, and adds the recipient to the organizer's \ncopy of the meeting event. This convenience is not available when forwarding from an Outlook.com account.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendar/events/{{$parameter[\"event-id\"]}}/instances/{{$parameter[\"event-id1\"]}}/microsoft.graph.forward"
						}
					}
				},
				{
					"name": "Users User Calendar Events Event Instances Event Snooze Reminder",
					"value": "Users User Calendar Events Event Instances Event Snooze Reminder",
					"action": "Invoke action snoozeReminder",
					"description": "Postpone a reminder for an event in a user calendar until a new time.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendar/events/{{$parameter[\"event-id\"]}}/instances/{{$parameter[\"event-id1\"]}}/microsoft.graph.snoozeReminder"
						}
					}
				},
				{
					"name": "Users User Calendar Events Event Instances Event Tentatively Accept",
					"value": "Users User Calendar Events Event Instances Event Tentatively Accept",
					"action": "Invoke action tentativelyAccept",
					"description": "Tentatively accept the specified event in a user calendar. If the event allows proposals for new times, on responding tentative to the event, an invitee can choose to suggest an alternative time by including the **proposedNewTime** parameter. For more information on how to propose a time, and how to receive and accept a new time proposal, see Propose new meeting times.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendar/events/{{$parameter[\"event-id\"]}}/instances/{{$parameter[\"event-id1\"]}}/microsoft.graph.tentativelyAccept"
						}
					}
				},
				{
					"name": "Users User Calendar Events Event Accept",
					"value": "Users User Calendar Events Event Accept",
					"action": "Invoke action accept",
					"description": "Accept the specified event in a user calendar.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendar/events/{{$parameter[\"event-id\"]}}/microsoft.graph.accept"
						}
					}
				},
				{
					"name": "Users User Calendar Events Event Cancel",
					"value": "Users User Calendar Events Event Cancel",
					"action": "Invoke action cancel",
					"description": "This action allows the organizer of a meeting to send a cancellation message and cancel the event.  The action moves the event to the Deleted Items folder. The organizer can also cancel an occurrence of a recurring meeting \nby providing the occurrence event ID. An attendee calling this action gets an error (HTTP 400 Bad Request), with the following\nerror message: 'Your request can't be completed. You need to be an organizer to cancel a meeting.' This action differs from Delete in that **Cancel** is available to only the organizer, and lets\nthe organizer send a custom message to the attendees about the cancellation.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendar/events/{{$parameter[\"event-id\"]}}/microsoft.graph.cancel"
						}
					}
				},
				{
					"name": "Users User Calendar Events Event Decline",
					"value": "Users User Calendar Events Event Decline",
					"action": "Invoke action decline",
					"description": "Decline invitation to the specified event in a user calendar. If the event allows proposals for new times, on declining the event, an invitee can choose to suggest an alternative time by including the **proposedNewTime** parameter. For more information on how to propose a time, and how to receive and accept a new time proposal, see Propose new meeting times.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendar/events/{{$parameter[\"event-id\"]}}/microsoft.graph.decline"
						}
					}
				},
				{
					"name": "Users User Calendar Events Event Dismiss Reminder",
					"value": "Users User Calendar Events Event Dismiss Reminder",
					"action": "Invoke action dismissReminder",
					"description": "Dismiss a reminder that has been triggered for an event in a user calendar.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendar/events/{{$parameter[\"event-id\"]}}/microsoft.graph.dismissReminder"
						}
					}
				},
				{
					"name": "Users User Calendar Events Event Forward",
					"value": "Users User Calendar Events Event Forward",
					"action": "Invoke action forward",
					"description": "This action allows the organizer or attendee of a meeting event to forward the \nmeeting request to a new recipient.  If the meeting event is forwarded from an attendee's Microsoft 365 mailbox to another recipient, this action \nalso sends a message to notify the organizer of the forwarding, and adds the recipient to the organizer's \ncopy of the meeting event. This convenience is not available when forwarding from an Outlook.com account.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendar/events/{{$parameter[\"event-id\"]}}/microsoft.graph.forward"
						}
					}
				},
				{
					"name": "Users User Calendar Events Event Snooze Reminder",
					"value": "Users User Calendar Events Event Snooze Reminder",
					"action": "Invoke action snoozeReminder",
					"description": "Postpone a reminder for an event in a user calendar until a new time.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendar/events/{{$parameter[\"event-id\"]}}/microsoft.graph.snoozeReminder"
						}
					}
				},
				{
					"name": "Users User Calendar Events Event Tentatively Accept",
					"value": "Users User Calendar Events Event Tentatively Accept",
					"action": "Invoke action tentativelyAccept",
					"description": "Tentatively accept the specified event in a user calendar. If the event allows proposals for new times, on responding tentative to the event, an invitee can choose to suggest an alternative time by including the **proposedNewTime** parameter. For more information on how to propose a time, and how to receive and accept a new time proposal, see Propose new meeting times.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendar/events/{{$parameter[\"event-id\"]}}/microsoft.graph.tentativelyAccept"
						}
					}
				},
				{
					"name": "Users User Calendar Get Schedule",
					"value": "Users User Calendar Get Schedule",
					"action": "Invoke action getSchedule",
					"description": "Get the free/busy availability information for a collection of users, distributions lists, or resources (rooms or equipment) for a specified time period.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendar/microsoft.graph.getSchedule"
						}
					}
				},
				{
					"name": "Users User Calendar Groups Calendar Group Calendars Calendar Calendar View Event Attachments Create Upload Session",
					"value": "Users User Calendar Groups Calendar Group Calendars Calendar Calendar View Event Attachments Create Upload Session",
					"action": "Invoke action createUploadSession",
					"description": "Create an upload session that allows an app to iteratively upload ranges of a file, so as to attach the file to the specified Outlook item. The item can be a message or event. Use this approach to attach a file if the file size is between 3 MB and 150 MB. To attach a file that's smaller than 3 MB, do a `POST` operation on the **attachments** navigation property of the Outlook item; see how to do this for a message or for an event.  As part of the response, this action returns an upload URL that you can use in subsequent sequential `PUT` queries. Request headers for each `PUT` operation let you specify the exact range of bytes to be uploaded. This allows transfer to be resumed, in case the network connection is dropped during upload.  The following are the steps to attach a file to an Outlook item using an upload session: See attach large files to Outlook messages or events for an example.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendarGroups/{{$parameter[\"calendarGroup-id\"]}}/calendars/{{$parameter[\"calendar-id\"]}}/calendarView/{{$parameter[\"event-id\"]}}/attachments/microsoft.graph.createUploadSession"
						}
					}
				},
				{
					"name": "Users User Calendar Groups Calendar Group Calendars Calendar Calendar View Event Instances Event Attachments Create Upload Session",
					"value": "Users User Calendar Groups Calendar Group Calendars Calendar Calendar View Event Instances Event Attachments Create Upload Session",
					"action": "Invoke action createUploadSession",
					"description": "Create an upload session that allows an app to iteratively upload ranges of a file, so as to attach the file to the specified Outlook item. The item can be a message or event. Use this approach to attach a file if the file size is between 3 MB and 150 MB. To attach a file that's smaller than 3 MB, do a `POST` operation on the **attachments** navigation property of the Outlook item; see how to do this for a message or for an event.  As part of the response, this action returns an upload URL that you can use in subsequent sequential `PUT` queries. Request headers for each `PUT` operation let you specify the exact range of bytes to be uploaded. This allows transfer to be resumed, in case the network connection is dropped during upload.  The following are the steps to attach a file to an Outlook item using an upload session: See attach large files to Outlook messages or events for an example.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendarGroups/{{$parameter[\"calendarGroup-id\"]}}/calendars/{{$parameter[\"calendar-id\"]}}/calendarView/{{$parameter[\"event-id\"]}}/instances/{{$parameter[\"event-id1\"]}}/attachments/microsoft.graph.createUploadSession"
						}
					}
				},
				{
					"name": "Users User Calendar Groups Calendar Group Calendars Calendar Calendar View Event Instances Event Accept",
					"value": "Users User Calendar Groups Calendar Group Calendars Calendar Calendar View Event Instances Event Accept",
					"action": "Invoke action accept",
					"description": "Accept the specified event in a user calendar.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendarGroups/{{$parameter[\"calendarGroup-id\"]}}/calendars/{{$parameter[\"calendar-id\"]}}/calendarView/{{$parameter[\"event-id\"]}}/instances/{{$parameter[\"event-id1\"]}}/microsoft.graph.accept"
						}
					}
				},
				{
					"name": "Users User Calendar Groups Calendar Group Calendars Calendar Calendar View Event Instances Event Cancel",
					"value": "Users User Calendar Groups Calendar Group Calendars Calendar Calendar View Event Instances Event Cancel",
					"action": "Invoke action cancel",
					"description": "This action allows the organizer of a meeting to send a cancellation message and cancel the event.  The action moves the event to the Deleted Items folder. The organizer can also cancel an occurrence of a recurring meeting \nby providing the occurrence event ID. An attendee calling this action gets an error (HTTP 400 Bad Request), with the following\nerror message: 'Your request can't be completed. You need to be an organizer to cancel a meeting.' This action differs from Delete in that **Cancel** is available to only the organizer, and lets\nthe organizer send a custom message to the attendees about the cancellation.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendarGroups/{{$parameter[\"calendarGroup-id\"]}}/calendars/{{$parameter[\"calendar-id\"]}}/calendarView/{{$parameter[\"event-id\"]}}/instances/{{$parameter[\"event-id1\"]}}/microsoft.graph.cancel"
						}
					}
				},
				{
					"name": "Users User Calendar Groups Calendar Group Calendars Calendar Calendar View Event Instances Event Decline",
					"value": "Users User Calendar Groups Calendar Group Calendars Calendar Calendar View Event Instances Event Decline",
					"action": "Invoke action decline",
					"description": "Decline invitation to the specified event in a user calendar. If the event allows proposals for new times, on declining the event, an invitee can choose to suggest an alternative time by including the **proposedNewTime** parameter. For more information on how to propose a time, and how to receive and accept a new time proposal, see Propose new meeting times.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendarGroups/{{$parameter[\"calendarGroup-id\"]}}/calendars/{{$parameter[\"calendar-id\"]}}/calendarView/{{$parameter[\"event-id\"]}}/instances/{{$parameter[\"event-id1\"]}}/microsoft.graph.decline"
						}
					}
				},
				{
					"name": "Users User Calendar Groups Calendar Group Calendars Calendar Calendar View Event Instances Event Dismiss Reminder",
					"value": "Users User Calendar Groups Calendar Group Calendars Calendar Calendar View Event Instances Event Dismiss Reminder",
					"action": "Invoke action dismissReminder",
					"description": "Dismiss a reminder that has been triggered for an event in a user calendar.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendarGroups/{{$parameter[\"calendarGroup-id\"]}}/calendars/{{$parameter[\"calendar-id\"]}}/calendarView/{{$parameter[\"event-id\"]}}/instances/{{$parameter[\"event-id1\"]}}/microsoft.graph.dismissReminder"
						}
					}
				},
				{
					"name": "Users User Calendar Groups Calendar Group Calendars Calendar Calendar View Event Instances Event Forward",
					"value": "Users User Calendar Groups Calendar Group Calendars Calendar Calendar View Event Instances Event Forward",
					"action": "Invoke action forward",
					"description": "This action allows the organizer or attendee of a meeting event to forward the \nmeeting request to a new recipient.  If the meeting event is forwarded from an attendee's Microsoft 365 mailbox to another recipient, this action \nalso sends a message to notify the organizer of the forwarding, and adds the recipient to the organizer's \ncopy of the meeting event. This convenience is not available when forwarding from an Outlook.com account.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendarGroups/{{$parameter[\"calendarGroup-id\"]}}/calendars/{{$parameter[\"calendar-id\"]}}/calendarView/{{$parameter[\"event-id\"]}}/instances/{{$parameter[\"event-id1\"]}}/microsoft.graph.forward"
						}
					}
				},
				{
					"name": "Users User Calendar Groups Calendar Group Calendars Calendar Calendar View Event Instances Event Snooze Reminder",
					"value": "Users User Calendar Groups Calendar Group Calendars Calendar Calendar View Event Instances Event Snooze Reminder",
					"action": "Invoke action snoozeReminder",
					"description": "Postpone a reminder for an event in a user calendar until a new time.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendarGroups/{{$parameter[\"calendarGroup-id\"]}}/calendars/{{$parameter[\"calendar-id\"]}}/calendarView/{{$parameter[\"event-id\"]}}/instances/{{$parameter[\"event-id1\"]}}/microsoft.graph.snoozeReminder"
						}
					}
				},
				{
					"name": "Users User Calendar Groups Calendar Group Calendars Calendar Calendar View Event Instances Event Tentatively Accept",
					"value": "Users User Calendar Groups Calendar Group Calendars Calendar Calendar View Event Instances Event Tentatively Accept",
					"action": "Invoke action tentativelyAccept",
					"description": "Tentatively accept the specified event in a user calendar. If the event allows proposals for new times, on responding tentative to the event, an invitee can choose to suggest an alternative time by including the **proposedNewTime** parameter. For more information on how to propose a time, and how to receive and accept a new time proposal, see Propose new meeting times.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendarGroups/{{$parameter[\"calendarGroup-id\"]}}/calendars/{{$parameter[\"calendar-id\"]}}/calendarView/{{$parameter[\"event-id\"]}}/instances/{{$parameter[\"event-id1\"]}}/microsoft.graph.tentativelyAccept"
						}
					}
				},
				{
					"name": "Users User Calendar Groups Calendar Group Calendars Calendar Calendar View Event Accept",
					"value": "Users User Calendar Groups Calendar Group Calendars Calendar Calendar View Event Accept",
					"action": "Invoke action accept",
					"description": "Accept the specified event in a user calendar.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendarGroups/{{$parameter[\"calendarGroup-id\"]}}/calendars/{{$parameter[\"calendar-id\"]}}/calendarView/{{$parameter[\"event-id\"]}}/microsoft.graph.accept"
						}
					}
				},
				{
					"name": "Users User Calendar Groups Calendar Group Calendars Calendar Calendar View Event Cancel",
					"value": "Users User Calendar Groups Calendar Group Calendars Calendar Calendar View Event Cancel",
					"action": "Invoke action cancel",
					"description": "This action allows the organizer of a meeting to send a cancellation message and cancel the event.  The action moves the event to the Deleted Items folder. The organizer can also cancel an occurrence of a recurring meeting \nby providing the occurrence event ID. An attendee calling this action gets an error (HTTP 400 Bad Request), with the following\nerror message: 'Your request can't be completed. You need to be an organizer to cancel a meeting.' This action differs from Delete in that **Cancel** is available to only the organizer, and lets\nthe organizer send a custom message to the attendees about the cancellation.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendarGroups/{{$parameter[\"calendarGroup-id\"]}}/calendars/{{$parameter[\"calendar-id\"]}}/calendarView/{{$parameter[\"event-id\"]}}/microsoft.graph.cancel"
						}
					}
				},
				{
					"name": "Users User Calendar Groups Calendar Group Calendars Calendar Calendar View Event Decline",
					"value": "Users User Calendar Groups Calendar Group Calendars Calendar Calendar View Event Decline",
					"action": "Invoke action decline",
					"description": "Decline invitation to the specified event in a user calendar. If the event allows proposals for new times, on declining the event, an invitee can choose to suggest an alternative time by including the **proposedNewTime** parameter. For more information on how to propose a time, and how to receive and accept a new time proposal, see Propose new meeting times.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendarGroups/{{$parameter[\"calendarGroup-id\"]}}/calendars/{{$parameter[\"calendar-id\"]}}/calendarView/{{$parameter[\"event-id\"]}}/microsoft.graph.decline"
						}
					}
				},
				{
					"name": "Users User Calendar Groups Calendar Group Calendars Calendar Calendar View Event Dismiss Reminder",
					"value": "Users User Calendar Groups Calendar Group Calendars Calendar Calendar View Event Dismiss Reminder",
					"action": "Invoke action dismissReminder",
					"description": "Dismiss a reminder that has been triggered for an event in a user calendar.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendarGroups/{{$parameter[\"calendarGroup-id\"]}}/calendars/{{$parameter[\"calendar-id\"]}}/calendarView/{{$parameter[\"event-id\"]}}/microsoft.graph.dismissReminder"
						}
					}
				},
				{
					"name": "Users User Calendar Groups Calendar Group Calendars Calendar Calendar View Event Forward",
					"value": "Users User Calendar Groups Calendar Group Calendars Calendar Calendar View Event Forward",
					"action": "Invoke action forward",
					"description": "This action allows the organizer or attendee of a meeting event to forward the \nmeeting request to a new recipient.  If the meeting event is forwarded from an attendee's Microsoft 365 mailbox to another recipient, this action \nalso sends a message to notify the organizer of the forwarding, and adds the recipient to the organizer's \ncopy of the meeting event. This convenience is not available when forwarding from an Outlook.com account.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendarGroups/{{$parameter[\"calendarGroup-id\"]}}/calendars/{{$parameter[\"calendar-id\"]}}/calendarView/{{$parameter[\"event-id\"]}}/microsoft.graph.forward"
						}
					}
				},
				{
					"name": "Users User Calendar Groups Calendar Group Calendars Calendar Calendar View Event Snooze Reminder",
					"value": "Users User Calendar Groups Calendar Group Calendars Calendar Calendar View Event Snooze Reminder",
					"action": "Invoke action snoozeReminder",
					"description": "Postpone a reminder for an event in a user calendar until a new time.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendarGroups/{{$parameter[\"calendarGroup-id\"]}}/calendars/{{$parameter[\"calendar-id\"]}}/calendarView/{{$parameter[\"event-id\"]}}/microsoft.graph.snoozeReminder"
						}
					}
				},
				{
					"name": "Users User Calendar Groups Calendar Group Calendars Calendar Calendar View Event Tentatively Accept",
					"value": "Users User Calendar Groups Calendar Group Calendars Calendar Calendar View Event Tentatively Accept",
					"action": "Invoke action tentativelyAccept",
					"description": "Tentatively accept the specified event in a user calendar. If the event allows proposals for new times, on responding tentative to the event, an invitee can choose to suggest an alternative time by including the **proposedNewTime** parameter. For more information on how to propose a time, and how to receive and accept a new time proposal, see Propose new meeting times.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendarGroups/{{$parameter[\"calendarGroup-id\"]}}/calendars/{{$parameter[\"calendar-id\"]}}/calendarView/{{$parameter[\"event-id\"]}}/microsoft.graph.tentativelyAccept"
						}
					}
				},
				{
					"name": "Users User Calendar Groups Calendar Group Calendars Calendar Events Event Attachments Create Upload Session",
					"value": "Users User Calendar Groups Calendar Group Calendars Calendar Events Event Attachments Create Upload Session",
					"action": "Invoke action createUploadSession",
					"description": "Create an upload session that allows an app to iteratively upload ranges of a file, so as to attach the file to the specified Outlook item. The item can be a message or event. Use this approach to attach a file if the file size is between 3 MB and 150 MB. To attach a file that's smaller than 3 MB, do a `POST` operation on the **attachments** navigation property of the Outlook item; see how to do this for a message or for an event.  As part of the response, this action returns an upload URL that you can use in subsequent sequential `PUT` queries. Request headers for each `PUT` operation let you specify the exact range of bytes to be uploaded. This allows transfer to be resumed, in case the network connection is dropped during upload.  The following are the steps to attach a file to an Outlook item using an upload session: See attach large files to Outlook messages or events for an example.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendarGroups/{{$parameter[\"calendarGroup-id\"]}}/calendars/{{$parameter[\"calendar-id\"]}}/events/{{$parameter[\"event-id\"]}}/attachments/microsoft.graph.createUploadSession"
						}
					}
				},
				{
					"name": "Users User Calendar Groups Calendar Group Calendars Calendar Events Event Instances Event Attachments Create Upload Session",
					"value": "Users User Calendar Groups Calendar Group Calendars Calendar Events Event Instances Event Attachments Create Upload Session",
					"action": "Invoke action createUploadSession",
					"description": "Create an upload session that allows an app to iteratively upload ranges of a file, so as to attach the file to the specified Outlook item. The item can be a message or event. Use this approach to attach a file if the file size is between 3 MB and 150 MB. To attach a file that's smaller than 3 MB, do a `POST` operation on the **attachments** navigation property of the Outlook item; see how to do this for a message or for an event.  As part of the response, this action returns an upload URL that you can use in subsequent sequential `PUT` queries. Request headers for each `PUT` operation let you specify the exact range of bytes to be uploaded. This allows transfer to be resumed, in case the network connection is dropped during upload.  The following are the steps to attach a file to an Outlook item using an upload session: See attach large files to Outlook messages or events for an example.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendarGroups/{{$parameter[\"calendarGroup-id\"]}}/calendars/{{$parameter[\"calendar-id\"]}}/events/{{$parameter[\"event-id\"]}}/instances/{{$parameter[\"event-id1\"]}}/attachments/microsoft.graph.createUploadSession"
						}
					}
				},
				{
					"name": "Users User Calendar Groups Calendar Group Calendars Calendar Events Event Instances Event Accept",
					"value": "Users User Calendar Groups Calendar Group Calendars Calendar Events Event Instances Event Accept",
					"action": "Invoke action accept",
					"description": "Accept the specified event in a user calendar.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendarGroups/{{$parameter[\"calendarGroup-id\"]}}/calendars/{{$parameter[\"calendar-id\"]}}/events/{{$parameter[\"event-id\"]}}/instances/{{$parameter[\"event-id1\"]}}/microsoft.graph.accept"
						}
					}
				},
				{
					"name": "Users User Calendar Groups Calendar Group Calendars Calendar Events Event Instances Event Cancel",
					"value": "Users User Calendar Groups Calendar Group Calendars Calendar Events Event Instances Event Cancel",
					"action": "Invoke action cancel",
					"description": "This action allows the organizer of a meeting to send a cancellation message and cancel the event.  The action moves the event to the Deleted Items folder. The organizer can also cancel an occurrence of a recurring meeting \nby providing the occurrence event ID. An attendee calling this action gets an error (HTTP 400 Bad Request), with the following\nerror message: 'Your request can't be completed. You need to be an organizer to cancel a meeting.' This action differs from Delete in that **Cancel** is available to only the organizer, and lets\nthe organizer send a custom message to the attendees about the cancellation.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendarGroups/{{$parameter[\"calendarGroup-id\"]}}/calendars/{{$parameter[\"calendar-id\"]}}/events/{{$parameter[\"event-id\"]}}/instances/{{$parameter[\"event-id1\"]}}/microsoft.graph.cancel"
						}
					}
				},
				{
					"name": "Users User Calendar Groups Calendar Group Calendars Calendar Events Event Instances Event Decline",
					"value": "Users User Calendar Groups Calendar Group Calendars Calendar Events Event Instances Event Decline",
					"action": "Invoke action decline",
					"description": "Decline invitation to the specified event in a user calendar. If the event allows proposals for new times, on declining the event, an invitee can choose to suggest an alternative time by including the **proposedNewTime** parameter. For more information on how to propose a time, and how to receive and accept a new time proposal, see Propose new meeting times.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendarGroups/{{$parameter[\"calendarGroup-id\"]}}/calendars/{{$parameter[\"calendar-id\"]}}/events/{{$parameter[\"event-id\"]}}/instances/{{$parameter[\"event-id1\"]}}/microsoft.graph.decline"
						}
					}
				},
				{
					"name": "Users User Calendar Groups Calendar Group Calendars Calendar Events Event Instances Event Dismiss Reminder",
					"value": "Users User Calendar Groups Calendar Group Calendars Calendar Events Event Instances Event Dismiss Reminder",
					"action": "Invoke action dismissReminder",
					"description": "Dismiss a reminder that has been triggered for an event in a user calendar.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendarGroups/{{$parameter[\"calendarGroup-id\"]}}/calendars/{{$parameter[\"calendar-id\"]}}/events/{{$parameter[\"event-id\"]}}/instances/{{$parameter[\"event-id1\"]}}/microsoft.graph.dismissReminder"
						}
					}
				},
				{
					"name": "Users User Calendar Groups Calendar Group Calendars Calendar Events Event Instances Event Forward",
					"value": "Users User Calendar Groups Calendar Group Calendars Calendar Events Event Instances Event Forward",
					"action": "Invoke action forward",
					"description": "This action allows the organizer or attendee of a meeting event to forward the \nmeeting request to a new recipient.  If the meeting event is forwarded from an attendee's Microsoft 365 mailbox to another recipient, this action \nalso sends a message to notify the organizer of the forwarding, and adds the recipient to the organizer's \ncopy of the meeting event. This convenience is not available when forwarding from an Outlook.com account.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendarGroups/{{$parameter[\"calendarGroup-id\"]}}/calendars/{{$parameter[\"calendar-id\"]}}/events/{{$parameter[\"event-id\"]}}/instances/{{$parameter[\"event-id1\"]}}/microsoft.graph.forward"
						}
					}
				},
				{
					"name": "Users User Calendar Groups Calendar Group Calendars Calendar Events Event Instances Event Snooze Reminder",
					"value": "Users User Calendar Groups Calendar Group Calendars Calendar Events Event Instances Event Snooze Reminder",
					"action": "Invoke action snoozeReminder",
					"description": "Postpone a reminder for an event in a user calendar until a new time.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendarGroups/{{$parameter[\"calendarGroup-id\"]}}/calendars/{{$parameter[\"calendar-id\"]}}/events/{{$parameter[\"event-id\"]}}/instances/{{$parameter[\"event-id1\"]}}/microsoft.graph.snoozeReminder"
						}
					}
				},
				{
					"name": "Users User Calendar Groups Calendar Group Calendars Calendar Events Event Instances Event Tentatively Accept",
					"value": "Users User Calendar Groups Calendar Group Calendars Calendar Events Event Instances Event Tentatively Accept",
					"action": "Invoke action tentativelyAccept",
					"description": "Tentatively accept the specified event in a user calendar. If the event allows proposals for new times, on responding tentative to the event, an invitee can choose to suggest an alternative time by including the **proposedNewTime** parameter. For more information on how to propose a time, and how to receive and accept a new time proposal, see Propose new meeting times.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendarGroups/{{$parameter[\"calendarGroup-id\"]}}/calendars/{{$parameter[\"calendar-id\"]}}/events/{{$parameter[\"event-id\"]}}/instances/{{$parameter[\"event-id1\"]}}/microsoft.graph.tentativelyAccept"
						}
					}
				},
				{
					"name": "Users User Calendar Groups Calendar Group Calendars Calendar Events Event Accept",
					"value": "Users User Calendar Groups Calendar Group Calendars Calendar Events Event Accept",
					"action": "Invoke action accept",
					"description": "Accept the specified event in a user calendar.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendarGroups/{{$parameter[\"calendarGroup-id\"]}}/calendars/{{$parameter[\"calendar-id\"]}}/events/{{$parameter[\"event-id\"]}}/microsoft.graph.accept"
						}
					}
				},
				{
					"name": "Users User Calendar Groups Calendar Group Calendars Calendar Events Event Cancel",
					"value": "Users User Calendar Groups Calendar Group Calendars Calendar Events Event Cancel",
					"action": "Invoke action cancel",
					"description": "This action allows the organizer of a meeting to send a cancellation message and cancel the event.  The action moves the event to the Deleted Items folder. The organizer can also cancel an occurrence of a recurring meeting \nby providing the occurrence event ID. An attendee calling this action gets an error (HTTP 400 Bad Request), with the following\nerror message: 'Your request can't be completed. You need to be an organizer to cancel a meeting.' This action differs from Delete in that **Cancel** is available to only the organizer, and lets\nthe organizer send a custom message to the attendees about the cancellation.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendarGroups/{{$parameter[\"calendarGroup-id\"]}}/calendars/{{$parameter[\"calendar-id\"]}}/events/{{$parameter[\"event-id\"]}}/microsoft.graph.cancel"
						}
					}
				},
				{
					"name": "Users User Calendar Groups Calendar Group Calendars Calendar Events Event Decline",
					"value": "Users User Calendar Groups Calendar Group Calendars Calendar Events Event Decline",
					"action": "Invoke action decline",
					"description": "Decline invitation to the specified event in a user calendar. If the event allows proposals for new times, on declining the event, an invitee can choose to suggest an alternative time by including the **proposedNewTime** parameter. For more information on how to propose a time, and how to receive and accept a new time proposal, see Propose new meeting times.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendarGroups/{{$parameter[\"calendarGroup-id\"]}}/calendars/{{$parameter[\"calendar-id\"]}}/events/{{$parameter[\"event-id\"]}}/microsoft.graph.decline"
						}
					}
				},
				{
					"name": "Users User Calendar Groups Calendar Group Calendars Calendar Events Event Dismiss Reminder",
					"value": "Users User Calendar Groups Calendar Group Calendars Calendar Events Event Dismiss Reminder",
					"action": "Invoke action dismissReminder",
					"description": "Dismiss a reminder that has been triggered for an event in a user calendar.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendarGroups/{{$parameter[\"calendarGroup-id\"]}}/calendars/{{$parameter[\"calendar-id\"]}}/events/{{$parameter[\"event-id\"]}}/microsoft.graph.dismissReminder"
						}
					}
				},
				{
					"name": "Users User Calendar Groups Calendar Group Calendars Calendar Events Event Forward",
					"value": "Users User Calendar Groups Calendar Group Calendars Calendar Events Event Forward",
					"action": "Invoke action forward",
					"description": "This action allows the organizer or attendee of a meeting event to forward the \nmeeting request to a new recipient.  If the meeting event is forwarded from an attendee's Microsoft 365 mailbox to another recipient, this action \nalso sends a message to notify the organizer of the forwarding, and adds the recipient to the organizer's \ncopy of the meeting event. This convenience is not available when forwarding from an Outlook.com account.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendarGroups/{{$parameter[\"calendarGroup-id\"]}}/calendars/{{$parameter[\"calendar-id\"]}}/events/{{$parameter[\"event-id\"]}}/microsoft.graph.forward"
						}
					}
				},
				{
					"name": "Users User Calendar Groups Calendar Group Calendars Calendar Events Event Snooze Reminder",
					"value": "Users User Calendar Groups Calendar Group Calendars Calendar Events Event Snooze Reminder",
					"action": "Invoke action snoozeReminder",
					"description": "Postpone a reminder for an event in a user calendar until a new time.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendarGroups/{{$parameter[\"calendarGroup-id\"]}}/calendars/{{$parameter[\"calendar-id\"]}}/events/{{$parameter[\"event-id\"]}}/microsoft.graph.snoozeReminder"
						}
					}
				},
				{
					"name": "Users User Calendar Groups Calendar Group Calendars Calendar Events Event Tentatively Accept",
					"value": "Users User Calendar Groups Calendar Group Calendars Calendar Events Event Tentatively Accept",
					"action": "Invoke action tentativelyAccept",
					"description": "Tentatively accept the specified event in a user calendar. If the event allows proposals for new times, on responding tentative to the event, an invitee can choose to suggest an alternative time by including the **proposedNewTime** parameter. For more information on how to propose a time, and how to receive and accept a new time proposal, see Propose new meeting times.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendarGroups/{{$parameter[\"calendarGroup-id\"]}}/calendars/{{$parameter[\"calendar-id\"]}}/events/{{$parameter[\"event-id\"]}}/microsoft.graph.tentativelyAccept"
						}
					}
				},
				{
					"name": "Users User Calendar Groups Calendar Group Calendars Calendar Get Schedule",
					"value": "Users User Calendar Groups Calendar Group Calendars Calendar Get Schedule",
					"action": "Invoke action getSchedule",
					"description": "Get the free/busy availability information for a collection of users, distributions lists, or resources (rooms or equipment) for a specified time period.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendarGroups/{{$parameter[\"calendarGroup-id\"]}}/calendars/{{$parameter[\"calendar-id\"]}}/microsoft.graph.getSchedule"
						}
					}
				},
				{
					"name": "Users User Calendar View Event Attachments Create Upload Session",
					"value": "Users User Calendar View Event Attachments Create Upload Session",
					"action": "Invoke action createUploadSession",
					"description": "Create an upload session that allows an app to iteratively upload ranges of a file, so as to attach the file to the specified Outlook item. The item can be a message or event. Use this approach to attach a file if the file size is between 3 MB and 150 MB. To attach a file that's smaller than 3 MB, do a `POST` operation on the **attachments** navigation property of the Outlook item; see how to do this for a message or for an event.  As part of the response, this action returns an upload URL that you can use in subsequent sequential `PUT` queries. Request headers for each `PUT` operation let you specify the exact range of bytes to be uploaded. This allows transfer to be resumed, in case the network connection is dropped during upload.  The following are the steps to attach a file to an Outlook item using an upload session: See attach large files to Outlook messages or events for an example.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendarView/{{$parameter[\"event-id\"]}}/attachments/microsoft.graph.createUploadSession"
						}
					}
				},
				{
					"name": "Users User Calendar View Event Instances Event Attachments Create Upload Session",
					"value": "Users User Calendar View Event Instances Event Attachments Create Upload Session",
					"action": "Invoke action createUploadSession",
					"description": "Create an upload session that allows an app to iteratively upload ranges of a file, so as to attach the file to the specified Outlook item. The item can be a message or event. Use this approach to attach a file if the file size is between 3 MB and 150 MB. To attach a file that's smaller than 3 MB, do a `POST` operation on the **attachments** navigation property of the Outlook item; see how to do this for a message or for an event.  As part of the response, this action returns an upload URL that you can use in subsequent sequential `PUT` queries. Request headers for each `PUT` operation let you specify the exact range of bytes to be uploaded. This allows transfer to be resumed, in case the network connection is dropped during upload.  The following are the steps to attach a file to an Outlook item using an upload session: See attach large files to Outlook messages or events for an example.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendarView/{{$parameter[\"event-id\"]}}/instances/{{$parameter[\"event-id1\"]}}/attachments/microsoft.graph.createUploadSession"
						}
					}
				},
				{
					"name": "Users User Calendar View Event Instances Event Accept",
					"value": "Users User Calendar View Event Instances Event Accept",
					"action": "Invoke action accept",
					"description": "Accept the specified event in a user calendar.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendarView/{{$parameter[\"event-id\"]}}/instances/{{$parameter[\"event-id1\"]}}/microsoft.graph.accept"
						}
					}
				},
				{
					"name": "Users User Calendar View Event Instances Event Cancel",
					"value": "Users User Calendar View Event Instances Event Cancel",
					"action": "Invoke action cancel",
					"description": "This action allows the organizer of a meeting to send a cancellation message and cancel the event.  The action moves the event to the Deleted Items folder. The organizer can also cancel an occurrence of a recurring meeting \nby providing the occurrence event ID. An attendee calling this action gets an error (HTTP 400 Bad Request), with the following\nerror message: 'Your request can't be completed. You need to be an organizer to cancel a meeting.' This action differs from Delete in that **Cancel** is available to only the organizer, and lets\nthe organizer send a custom message to the attendees about the cancellation.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendarView/{{$parameter[\"event-id\"]}}/instances/{{$parameter[\"event-id1\"]}}/microsoft.graph.cancel"
						}
					}
				},
				{
					"name": "Users User Calendar View Event Instances Event Decline",
					"value": "Users User Calendar View Event Instances Event Decline",
					"action": "Invoke action decline",
					"description": "Decline invitation to the specified event in a user calendar. If the event allows proposals for new times, on declining the event, an invitee can choose to suggest an alternative time by including the **proposedNewTime** parameter. For more information on how to propose a time, and how to receive and accept a new time proposal, see Propose new meeting times.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendarView/{{$parameter[\"event-id\"]}}/instances/{{$parameter[\"event-id1\"]}}/microsoft.graph.decline"
						}
					}
				},
				{
					"name": "Users User Calendar View Event Instances Event Dismiss Reminder",
					"value": "Users User Calendar View Event Instances Event Dismiss Reminder",
					"action": "Invoke action dismissReminder",
					"description": "Dismiss a reminder that has been triggered for an event in a user calendar.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendarView/{{$parameter[\"event-id\"]}}/instances/{{$parameter[\"event-id1\"]}}/microsoft.graph.dismissReminder"
						}
					}
				},
				{
					"name": "Users User Calendar View Event Instances Event Forward",
					"value": "Users User Calendar View Event Instances Event Forward",
					"action": "Invoke action forward",
					"description": "This action allows the organizer or attendee of a meeting event to forward the \nmeeting request to a new recipient.  If the meeting event is forwarded from an attendee's Microsoft 365 mailbox to another recipient, this action \nalso sends a message to notify the organizer of the forwarding, and adds the recipient to the organizer's \ncopy of the meeting event. This convenience is not available when forwarding from an Outlook.com account.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendarView/{{$parameter[\"event-id\"]}}/instances/{{$parameter[\"event-id1\"]}}/microsoft.graph.forward"
						}
					}
				},
				{
					"name": "Users User Calendar View Event Instances Event Snooze Reminder",
					"value": "Users User Calendar View Event Instances Event Snooze Reminder",
					"action": "Invoke action snoozeReminder",
					"description": "Postpone a reminder for an event in a user calendar until a new time.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendarView/{{$parameter[\"event-id\"]}}/instances/{{$parameter[\"event-id1\"]}}/microsoft.graph.snoozeReminder"
						}
					}
				},
				{
					"name": "Users User Calendar View Event Instances Event Tentatively Accept",
					"value": "Users User Calendar View Event Instances Event Tentatively Accept",
					"action": "Invoke action tentativelyAccept",
					"description": "Tentatively accept the specified event in a user calendar. If the event allows proposals for new times, on responding tentative to the event, an invitee can choose to suggest an alternative time by including the **proposedNewTime** parameter. For more information on how to propose a time, and how to receive and accept a new time proposal, see Propose new meeting times.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendarView/{{$parameter[\"event-id\"]}}/instances/{{$parameter[\"event-id1\"]}}/microsoft.graph.tentativelyAccept"
						}
					}
				},
				{
					"name": "Users User Calendar View Event Accept",
					"value": "Users User Calendar View Event Accept",
					"action": "Invoke action accept",
					"description": "Accept the specified event in a user calendar.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendarView/{{$parameter[\"event-id\"]}}/microsoft.graph.accept"
						}
					}
				},
				{
					"name": "Users User Calendar View Event Cancel",
					"value": "Users User Calendar View Event Cancel",
					"action": "Invoke action cancel",
					"description": "This action allows the organizer of a meeting to send a cancellation message and cancel the event.  The action moves the event to the Deleted Items folder. The organizer can also cancel an occurrence of a recurring meeting \nby providing the occurrence event ID. An attendee calling this action gets an error (HTTP 400 Bad Request), with the following\nerror message: 'Your request can't be completed. You need to be an organizer to cancel a meeting.' This action differs from Delete in that **Cancel** is available to only the organizer, and lets\nthe organizer send a custom message to the attendees about the cancellation.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendarView/{{$parameter[\"event-id\"]}}/microsoft.graph.cancel"
						}
					}
				},
				{
					"name": "Users User Calendar View Event Decline",
					"value": "Users User Calendar View Event Decline",
					"action": "Invoke action decline",
					"description": "Decline invitation to the specified event in a user calendar. If the event allows proposals for new times, on declining the event, an invitee can choose to suggest an alternative time by including the **proposedNewTime** parameter. For more information on how to propose a time, and how to receive and accept a new time proposal, see Propose new meeting times.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendarView/{{$parameter[\"event-id\"]}}/microsoft.graph.decline"
						}
					}
				},
				{
					"name": "Users User Calendar View Event Dismiss Reminder",
					"value": "Users User Calendar View Event Dismiss Reminder",
					"action": "Invoke action dismissReminder",
					"description": "Dismiss a reminder that has been triggered for an event in a user calendar.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendarView/{{$parameter[\"event-id\"]}}/microsoft.graph.dismissReminder"
						}
					}
				},
				{
					"name": "Users User Calendar View Event Forward",
					"value": "Users User Calendar View Event Forward",
					"action": "Invoke action forward",
					"description": "This action allows the organizer or attendee of a meeting event to forward the \nmeeting request to a new recipient.  If the meeting event is forwarded from an attendee's Microsoft 365 mailbox to another recipient, this action \nalso sends a message to notify the organizer of the forwarding, and adds the recipient to the organizer's \ncopy of the meeting event. This convenience is not available when forwarding from an Outlook.com account.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendarView/{{$parameter[\"event-id\"]}}/microsoft.graph.forward"
						}
					}
				},
				{
					"name": "Users User Calendar View Event Snooze Reminder",
					"value": "Users User Calendar View Event Snooze Reminder",
					"action": "Invoke action snoozeReminder",
					"description": "Postpone a reminder for an event in a user calendar until a new time.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendarView/{{$parameter[\"event-id\"]}}/microsoft.graph.snoozeReminder"
						}
					}
				},
				{
					"name": "Users User Calendar View Event Tentatively Accept",
					"value": "Users User Calendar View Event Tentatively Accept",
					"action": "Invoke action tentativelyAccept",
					"description": "Tentatively accept the specified event in a user calendar. If the event allows proposals for new times, on responding tentative to the event, an invitee can choose to suggest an alternative time by including the **proposedNewTime** parameter. For more information on how to propose a time, and how to receive and accept a new time proposal, see Propose new meeting times.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendarView/{{$parameter[\"event-id\"]}}/microsoft.graph.tentativelyAccept"
						}
					}
				},
				{
					"name": "Users User Calendars Calendar Calendar View Event Attachments Create Upload Session",
					"value": "Users User Calendars Calendar Calendar View Event Attachments Create Upload Session",
					"action": "Invoke action createUploadSession",
					"description": "Create an upload session that allows an app to iteratively upload ranges of a file, so as to attach the file to the specified Outlook item. The item can be a message or event. Use this approach to attach a file if the file size is between 3 MB and 150 MB. To attach a file that's smaller than 3 MB, do a `POST` operation on the **attachments** navigation property of the Outlook item; see how to do this for a message or for an event.  As part of the response, this action returns an upload URL that you can use in subsequent sequential `PUT` queries. Request headers for each `PUT` operation let you specify the exact range of bytes to be uploaded. This allows transfer to be resumed, in case the network connection is dropped during upload.  The following are the steps to attach a file to an Outlook item using an upload session: See attach large files to Outlook messages or events for an example.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendars/{{$parameter[\"calendar-id\"]}}/calendarView/{{$parameter[\"event-id\"]}}/attachments/microsoft.graph.createUploadSession"
						}
					}
				},
				{
					"name": "Users User Calendars Calendar Calendar View Event Instances Event Attachments Create Upload Session",
					"value": "Users User Calendars Calendar Calendar View Event Instances Event Attachments Create Upload Session",
					"action": "Invoke action createUploadSession",
					"description": "Create an upload session that allows an app to iteratively upload ranges of a file, so as to attach the file to the specified Outlook item. The item can be a message or event. Use this approach to attach a file if the file size is between 3 MB and 150 MB. To attach a file that's smaller than 3 MB, do a `POST` operation on the **attachments** navigation property of the Outlook item; see how to do this for a message or for an event.  As part of the response, this action returns an upload URL that you can use in subsequent sequential `PUT` queries. Request headers for each `PUT` operation let you specify the exact range of bytes to be uploaded. This allows transfer to be resumed, in case the network connection is dropped during upload.  The following are the steps to attach a file to an Outlook item using an upload session: See attach large files to Outlook messages or events for an example.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendars/{{$parameter[\"calendar-id\"]}}/calendarView/{{$parameter[\"event-id\"]}}/instances/{{$parameter[\"event-id1\"]}}/attachments/microsoft.graph.createUploadSession"
						}
					}
				},
				{
					"name": "Users User Calendars Calendar Calendar View Event Instances Event Accept",
					"value": "Users User Calendars Calendar Calendar View Event Instances Event Accept",
					"action": "Invoke action accept",
					"description": "Accept the specified event in a user calendar.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendars/{{$parameter[\"calendar-id\"]}}/calendarView/{{$parameter[\"event-id\"]}}/instances/{{$parameter[\"event-id1\"]}}/microsoft.graph.accept"
						}
					}
				},
				{
					"name": "Users User Calendars Calendar Calendar View Event Instances Event Cancel",
					"value": "Users User Calendars Calendar Calendar View Event Instances Event Cancel",
					"action": "Invoke action cancel",
					"description": "This action allows the organizer of a meeting to send a cancellation message and cancel the event.  The action moves the event to the Deleted Items folder. The organizer can also cancel an occurrence of a recurring meeting \nby providing the occurrence event ID. An attendee calling this action gets an error (HTTP 400 Bad Request), with the following\nerror message: 'Your request can't be completed. You need to be an organizer to cancel a meeting.' This action differs from Delete in that **Cancel** is available to only the organizer, and lets\nthe organizer send a custom message to the attendees about the cancellation.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendars/{{$parameter[\"calendar-id\"]}}/calendarView/{{$parameter[\"event-id\"]}}/instances/{{$parameter[\"event-id1\"]}}/microsoft.graph.cancel"
						}
					}
				},
				{
					"name": "Users User Calendars Calendar Calendar View Event Instances Event Decline",
					"value": "Users User Calendars Calendar Calendar View Event Instances Event Decline",
					"action": "Invoke action decline",
					"description": "Decline invitation to the specified event in a user calendar. If the event allows proposals for new times, on declining the event, an invitee can choose to suggest an alternative time by including the **proposedNewTime** parameter. For more information on how to propose a time, and how to receive and accept a new time proposal, see Propose new meeting times.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendars/{{$parameter[\"calendar-id\"]}}/calendarView/{{$parameter[\"event-id\"]}}/instances/{{$parameter[\"event-id1\"]}}/microsoft.graph.decline"
						}
					}
				},
				{
					"name": "Users User Calendars Calendar Calendar View Event Instances Event Dismiss Reminder",
					"value": "Users User Calendars Calendar Calendar View Event Instances Event Dismiss Reminder",
					"action": "Invoke action dismissReminder",
					"description": "Dismiss a reminder that has been triggered for an event in a user calendar.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendars/{{$parameter[\"calendar-id\"]}}/calendarView/{{$parameter[\"event-id\"]}}/instances/{{$parameter[\"event-id1\"]}}/microsoft.graph.dismissReminder"
						}
					}
				},
				{
					"name": "Users User Calendars Calendar Calendar View Event Instances Event Forward",
					"value": "Users User Calendars Calendar Calendar View Event Instances Event Forward",
					"action": "Invoke action forward",
					"description": "This action allows the organizer or attendee of a meeting event to forward the \nmeeting request to a new recipient.  If the meeting event is forwarded from an attendee's Microsoft 365 mailbox to another recipient, this action \nalso sends a message to notify the organizer of the forwarding, and adds the recipient to the organizer's \ncopy of the meeting event. This convenience is not available when forwarding from an Outlook.com account.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendars/{{$parameter[\"calendar-id\"]}}/calendarView/{{$parameter[\"event-id\"]}}/instances/{{$parameter[\"event-id1\"]}}/microsoft.graph.forward"
						}
					}
				},
				{
					"name": "Users User Calendars Calendar Calendar View Event Instances Event Snooze Reminder",
					"value": "Users User Calendars Calendar Calendar View Event Instances Event Snooze Reminder",
					"action": "Invoke action snoozeReminder",
					"description": "Postpone a reminder for an event in a user calendar until a new time.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendars/{{$parameter[\"calendar-id\"]}}/calendarView/{{$parameter[\"event-id\"]}}/instances/{{$parameter[\"event-id1\"]}}/microsoft.graph.snoozeReminder"
						}
					}
				},
				{
					"name": "Users User Calendars Calendar Calendar View Event Instances Event Tentatively Accept",
					"value": "Users User Calendars Calendar Calendar View Event Instances Event Tentatively Accept",
					"action": "Invoke action tentativelyAccept",
					"description": "Tentatively accept the specified event in a user calendar. If the event allows proposals for new times, on responding tentative to the event, an invitee can choose to suggest an alternative time by including the **proposedNewTime** parameter. For more information on how to propose a time, and how to receive and accept a new time proposal, see Propose new meeting times.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendars/{{$parameter[\"calendar-id\"]}}/calendarView/{{$parameter[\"event-id\"]}}/instances/{{$parameter[\"event-id1\"]}}/microsoft.graph.tentativelyAccept"
						}
					}
				},
				{
					"name": "Users User Calendars Calendar Calendar View Event Accept",
					"value": "Users User Calendars Calendar Calendar View Event Accept",
					"action": "Invoke action accept",
					"description": "Accept the specified event in a user calendar.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendars/{{$parameter[\"calendar-id\"]}}/calendarView/{{$parameter[\"event-id\"]}}/microsoft.graph.accept"
						}
					}
				},
				{
					"name": "Users User Calendars Calendar Calendar View Event Cancel",
					"value": "Users User Calendars Calendar Calendar View Event Cancel",
					"action": "Invoke action cancel",
					"description": "This action allows the organizer of a meeting to send a cancellation message and cancel the event.  The action moves the event to the Deleted Items folder. The organizer can also cancel an occurrence of a recurring meeting \nby providing the occurrence event ID. An attendee calling this action gets an error (HTTP 400 Bad Request), with the following\nerror message: 'Your request can't be completed. You need to be an organizer to cancel a meeting.' This action differs from Delete in that **Cancel** is available to only the organizer, and lets\nthe organizer send a custom message to the attendees about the cancellation.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendars/{{$parameter[\"calendar-id\"]}}/calendarView/{{$parameter[\"event-id\"]}}/microsoft.graph.cancel"
						}
					}
				},
				{
					"name": "Users User Calendars Calendar Calendar View Event Decline",
					"value": "Users User Calendars Calendar Calendar View Event Decline",
					"action": "Invoke action decline",
					"description": "Decline invitation to the specified event in a user calendar. If the event allows proposals for new times, on declining the event, an invitee can choose to suggest an alternative time by including the **proposedNewTime** parameter. For more information on how to propose a time, and how to receive and accept a new time proposal, see Propose new meeting times.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendars/{{$parameter[\"calendar-id\"]}}/calendarView/{{$parameter[\"event-id\"]}}/microsoft.graph.decline"
						}
					}
				},
				{
					"name": "Users User Calendars Calendar Calendar View Event Dismiss Reminder",
					"value": "Users User Calendars Calendar Calendar View Event Dismiss Reminder",
					"action": "Invoke action dismissReminder",
					"description": "Dismiss a reminder that has been triggered for an event in a user calendar.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendars/{{$parameter[\"calendar-id\"]}}/calendarView/{{$parameter[\"event-id\"]}}/microsoft.graph.dismissReminder"
						}
					}
				},
				{
					"name": "Users User Calendars Calendar Calendar View Event Forward",
					"value": "Users User Calendars Calendar Calendar View Event Forward",
					"action": "Invoke action forward",
					"description": "This action allows the organizer or attendee of a meeting event to forward the \nmeeting request to a new recipient.  If the meeting event is forwarded from an attendee's Microsoft 365 mailbox to another recipient, this action \nalso sends a message to notify the organizer of the forwarding, and adds the recipient to the organizer's \ncopy of the meeting event. This convenience is not available when forwarding from an Outlook.com account.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendars/{{$parameter[\"calendar-id\"]}}/calendarView/{{$parameter[\"event-id\"]}}/microsoft.graph.forward"
						}
					}
				},
				{
					"name": "Users User Calendars Calendar Calendar View Event Snooze Reminder",
					"value": "Users User Calendars Calendar Calendar View Event Snooze Reminder",
					"action": "Invoke action snoozeReminder",
					"description": "Postpone a reminder for an event in a user calendar until a new time.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendars/{{$parameter[\"calendar-id\"]}}/calendarView/{{$parameter[\"event-id\"]}}/microsoft.graph.snoozeReminder"
						}
					}
				},
				{
					"name": "Users User Calendars Calendar Calendar View Event Tentatively Accept",
					"value": "Users User Calendars Calendar Calendar View Event Tentatively Accept",
					"action": "Invoke action tentativelyAccept",
					"description": "Tentatively accept the specified event in a user calendar. If the event allows proposals for new times, on responding tentative to the event, an invitee can choose to suggest an alternative time by including the **proposedNewTime** parameter. For more information on how to propose a time, and how to receive and accept a new time proposal, see Propose new meeting times.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendars/{{$parameter[\"calendar-id\"]}}/calendarView/{{$parameter[\"event-id\"]}}/microsoft.graph.tentativelyAccept"
						}
					}
				},
				{
					"name": "Users User Calendars Calendar Events Event Attachments Create Upload Session",
					"value": "Users User Calendars Calendar Events Event Attachments Create Upload Session",
					"action": "Invoke action createUploadSession",
					"description": "Create an upload session that allows an app to iteratively upload ranges of a file, so as to attach the file to the specified Outlook item. The item can be a message or event. Use this approach to attach a file if the file size is between 3 MB and 150 MB. To attach a file that's smaller than 3 MB, do a `POST` operation on the **attachments** navigation property of the Outlook item; see how to do this for a message or for an event.  As part of the response, this action returns an upload URL that you can use in subsequent sequential `PUT` queries. Request headers for each `PUT` operation let you specify the exact range of bytes to be uploaded. This allows transfer to be resumed, in case the network connection is dropped during upload.  The following are the steps to attach a file to an Outlook item using an upload session: See attach large files to Outlook messages or events for an example.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendars/{{$parameter[\"calendar-id\"]}}/events/{{$parameter[\"event-id\"]}}/attachments/microsoft.graph.createUploadSession"
						}
					}
				},
				{
					"name": "Users User Calendars Calendar Events Event Instances Event Attachments Create Upload Session",
					"value": "Users User Calendars Calendar Events Event Instances Event Attachments Create Upload Session",
					"action": "Invoke action createUploadSession",
					"description": "Create an upload session that allows an app to iteratively upload ranges of a file, so as to attach the file to the specified Outlook item. The item can be a message or event. Use this approach to attach a file if the file size is between 3 MB and 150 MB. To attach a file that's smaller than 3 MB, do a `POST` operation on the **attachments** navigation property of the Outlook item; see how to do this for a message or for an event.  As part of the response, this action returns an upload URL that you can use in subsequent sequential `PUT` queries. Request headers for each `PUT` operation let you specify the exact range of bytes to be uploaded. This allows transfer to be resumed, in case the network connection is dropped during upload.  The following are the steps to attach a file to an Outlook item using an upload session: See attach large files to Outlook messages or events for an example.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendars/{{$parameter[\"calendar-id\"]}}/events/{{$parameter[\"event-id\"]}}/instances/{{$parameter[\"event-id1\"]}}/attachments/microsoft.graph.createUploadSession"
						}
					}
				},
				{
					"name": "Users User Calendars Calendar Events Event Instances Event Accept",
					"value": "Users User Calendars Calendar Events Event Instances Event Accept",
					"action": "Invoke action accept",
					"description": "Accept the specified event in a user calendar.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendars/{{$parameter[\"calendar-id\"]}}/events/{{$parameter[\"event-id\"]}}/instances/{{$parameter[\"event-id1\"]}}/microsoft.graph.accept"
						}
					}
				},
				{
					"name": "Users User Calendars Calendar Events Event Instances Event Cancel",
					"value": "Users User Calendars Calendar Events Event Instances Event Cancel",
					"action": "Invoke action cancel",
					"description": "This action allows the organizer of a meeting to send a cancellation message and cancel the event.  The action moves the event to the Deleted Items folder. The organizer can also cancel an occurrence of a recurring meeting \nby providing the occurrence event ID. An attendee calling this action gets an error (HTTP 400 Bad Request), with the following\nerror message: 'Your request can't be completed. You need to be an organizer to cancel a meeting.' This action differs from Delete in that **Cancel** is available to only the organizer, and lets\nthe organizer send a custom message to the attendees about the cancellation.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendars/{{$parameter[\"calendar-id\"]}}/events/{{$parameter[\"event-id\"]}}/instances/{{$parameter[\"event-id1\"]}}/microsoft.graph.cancel"
						}
					}
				},
				{
					"name": "Users User Calendars Calendar Events Event Instances Event Decline",
					"value": "Users User Calendars Calendar Events Event Instances Event Decline",
					"action": "Invoke action decline",
					"description": "Decline invitation to the specified event in a user calendar. If the event allows proposals for new times, on declining the event, an invitee can choose to suggest an alternative time by including the **proposedNewTime** parameter. For more information on how to propose a time, and how to receive and accept a new time proposal, see Propose new meeting times.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendars/{{$parameter[\"calendar-id\"]}}/events/{{$parameter[\"event-id\"]}}/instances/{{$parameter[\"event-id1\"]}}/microsoft.graph.decline"
						}
					}
				},
				{
					"name": "Users User Calendars Calendar Events Event Instances Event Dismiss Reminder",
					"value": "Users User Calendars Calendar Events Event Instances Event Dismiss Reminder",
					"action": "Invoke action dismissReminder",
					"description": "Dismiss a reminder that has been triggered for an event in a user calendar.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendars/{{$parameter[\"calendar-id\"]}}/events/{{$parameter[\"event-id\"]}}/instances/{{$parameter[\"event-id1\"]}}/microsoft.graph.dismissReminder"
						}
					}
				},
				{
					"name": "Users User Calendars Calendar Events Event Instances Event Forward",
					"value": "Users User Calendars Calendar Events Event Instances Event Forward",
					"action": "Invoke action forward",
					"description": "This action allows the organizer or attendee of a meeting event to forward the \nmeeting request to a new recipient.  If the meeting event is forwarded from an attendee's Microsoft 365 mailbox to another recipient, this action \nalso sends a message to notify the organizer of the forwarding, and adds the recipient to the organizer's \ncopy of the meeting event. This convenience is not available when forwarding from an Outlook.com account.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendars/{{$parameter[\"calendar-id\"]}}/events/{{$parameter[\"event-id\"]}}/instances/{{$parameter[\"event-id1\"]}}/microsoft.graph.forward"
						}
					}
				},
				{
					"name": "Users User Calendars Calendar Events Event Instances Event Snooze Reminder",
					"value": "Users User Calendars Calendar Events Event Instances Event Snooze Reminder",
					"action": "Invoke action snoozeReminder",
					"description": "Postpone a reminder for an event in a user calendar until a new time.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendars/{{$parameter[\"calendar-id\"]}}/events/{{$parameter[\"event-id\"]}}/instances/{{$parameter[\"event-id1\"]}}/microsoft.graph.snoozeReminder"
						}
					}
				},
				{
					"name": "Users User Calendars Calendar Events Event Instances Event Tentatively Accept",
					"value": "Users User Calendars Calendar Events Event Instances Event Tentatively Accept",
					"action": "Invoke action tentativelyAccept",
					"description": "Tentatively accept the specified event in a user calendar. If the event allows proposals for new times, on responding tentative to the event, an invitee can choose to suggest an alternative time by including the **proposedNewTime** parameter. For more information on how to propose a time, and how to receive and accept a new time proposal, see Propose new meeting times.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendars/{{$parameter[\"calendar-id\"]}}/events/{{$parameter[\"event-id\"]}}/instances/{{$parameter[\"event-id1\"]}}/microsoft.graph.tentativelyAccept"
						}
					}
				},
				{
					"name": "Users User Calendars Calendar Events Event Accept",
					"value": "Users User Calendars Calendar Events Event Accept",
					"action": "Invoke action accept",
					"description": "Accept the specified event in a user calendar.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendars/{{$parameter[\"calendar-id\"]}}/events/{{$parameter[\"event-id\"]}}/microsoft.graph.accept"
						}
					}
				},
				{
					"name": "Users User Calendars Calendar Events Event Cancel",
					"value": "Users User Calendars Calendar Events Event Cancel",
					"action": "Invoke action cancel",
					"description": "This action allows the organizer of a meeting to send a cancellation message and cancel the event.  The action moves the event to the Deleted Items folder. The organizer can also cancel an occurrence of a recurring meeting \nby providing the occurrence event ID. An attendee calling this action gets an error (HTTP 400 Bad Request), with the following\nerror message: 'Your request can't be completed. You need to be an organizer to cancel a meeting.' This action differs from Delete in that **Cancel** is available to only the organizer, and lets\nthe organizer send a custom message to the attendees about the cancellation.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendars/{{$parameter[\"calendar-id\"]}}/events/{{$parameter[\"event-id\"]}}/microsoft.graph.cancel"
						}
					}
				},
				{
					"name": "Users User Calendars Calendar Events Event Decline",
					"value": "Users User Calendars Calendar Events Event Decline",
					"action": "Invoke action decline",
					"description": "Decline invitation to the specified event in a user calendar. If the event allows proposals for new times, on declining the event, an invitee can choose to suggest an alternative time by including the **proposedNewTime** parameter. For more information on how to propose a time, and how to receive and accept a new time proposal, see Propose new meeting times.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendars/{{$parameter[\"calendar-id\"]}}/events/{{$parameter[\"event-id\"]}}/microsoft.graph.decline"
						}
					}
				},
				{
					"name": "Users User Calendars Calendar Events Event Dismiss Reminder",
					"value": "Users User Calendars Calendar Events Event Dismiss Reminder",
					"action": "Invoke action dismissReminder",
					"description": "Dismiss a reminder that has been triggered for an event in a user calendar.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendars/{{$parameter[\"calendar-id\"]}}/events/{{$parameter[\"event-id\"]}}/microsoft.graph.dismissReminder"
						}
					}
				},
				{
					"name": "Users User Calendars Calendar Events Event Forward",
					"value": "Users User Calendars Calendar Events Event Forward",
					"action": "Invoke action forward",
					"description": "This action allows the organizer or attendee of a meeting event to forward the \nmeeting request to a new recipient.  If the meeting event is forwarded from an attendee's Microsoft 365 mailbox to another recipient, this action \nalso sends a message to notify the organizer of the forwarding, and adds the recipient to the organizer's \ncopy of the meeting event. This convenience is not available when forwarding from an Outlook.com account.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendars/{{$parameter[\"calendar-id\"]}}/events/{{$parameter[\"event-id\"]}}/microsoft.graph.forward"
						}
					}
				},
				{
					"name": "Users User Calendars Calendar Events Event Snooze Reminder",
					"value": "Users User Calendars Calendar Events Event Snooze Reminder",
					"action": "Invoke action snoozeReminder",
					"description": "Postpone a reminder for an event in a user calendar until a new time.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendars/{{$parameter[\"calendar-id\"]}}/events/{{$parameter[\"event-id\"]}}/microsoft.graph.snoozeReminder"
						}
					}
				},
				{
					"name": "Users User Calendars Calendar Events Event Tentatively Accept",
					"value": "Users User Calendars Calendar Events Event Tentatively Accept",
					"action": "Invoke action tentativelyAccept",
					"description": "Tentatively accept the specified event in a user calendar. If the event allows proposals for new times, on responding tentative to the event, an invitee can choose to suggest an alternative time by including the **proposedNewTime** parameter. For more information on how to propose a time, and how to receive and accept a new time proposal, see Propose new meeting times.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendars/{{$parameter[\"calendar-id\"]}}/events/{{$parameter[\"event-id\"]}}/microsoft.graph.tentativelyAccept"
						}
					}
				},
				{
					"name": "Users User Calendars Calendar Get Schedule",
					"value": "Users User Calendars Calendar Get Schedule",
					"action": "Invoke action getSchedule",
					"description": "Get the free/busy availability information for a collection of users, distributions lists, or resources (rooms or equipment) for a specified time period.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/calendars/{{$parameter[\"calendar-id\"]}}/microsoft.graph.getSchedule"
						}
					}
				},
				{
					"name": "Users User Chats Chat Installed Apps Teams App Installation Upgrade",
					"value": "Users User Chats Chat Installed Apps Teams App Installation Upgrade",
					"action": "Invoke action upgrade",
					"description": "Upgrade an app installation within a chat.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/chats/{{$parameter[\"chat-id\"]}}/installedApps/{{$parameter[\"teamsAppInstallation-id\"]}}/microsoft.graph.upgrade"
						}
					}
				},
				{
					"name": "Users User Chats Chat Members Add",
					"value": "Users User Chats Chat Members Add",
					"action": "Invoke action add",
					"description": "Add multiple members in a single request to a team. The response provides details about which memberships could and couldn't be created.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/chats/{{$parameter[\"chat-id\"]}}/members/microsoft.graph.add"
						}
					}
				},
				{
					"name": "Users User Chats Chat Messages Chat Message Soft Delete",
					"value": "Users User Chats Chat Messages Chat Message Soft Delete",
					"action": "Invoke action softDelete",
					"description": "Invoke action softDelete",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/chats/{{$parameter[\"chat-id\"]}}/messages/{{$parameter[\"chatMessage-id\"]}}/microsoft.graph.softDelete"
						}
					}
				},
				{
					"name": "Users User Chats Chat Messages Chat Message Undo Soft Delete",
					"value": "Users User Chats Chat Messages Chat Message Undo Soft Delete",
					"action": "Invoke action undoSoftDelete",
					"description": "Invoke action undoSoftDelete",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/chats/{{$parameter[\"chat-id\"]}}/messages/{{$parameter[\"chatMessage-id\"]}}/microsoft.graph.undoSoftDelete"
						}
					}
				},
				{
					"name": "Users User Chats Chat Messages Chat Message Replies Chat Message Soft Delete",
					"value": "Users User Chats Chat Messages Chat Message Replies Chat Message Soft Delete",
					"action": "Invoke action softDelete",
					"description": "Invoke action softDelete",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/chats/{{$parameter[\"chat-id\"]}}/messages/{{$parameter[\"chatMessage-id\"]}}/replies/{{$parameter[\"chatMessage-id1\"]}}/microsoft.graph.softDelete"
						}
					}
				},
				{
					"name": "Users User Chats Chat Messages Chat Message Replies Chat Message Undo Soft Delete",
					"value": "Users User Chats Chat Messages Chat Message Replies Chat Message Undo Soft Delete",
					"action": "Invoke action undoSoftDelete",
					"description": "Invoke action undoSoftDelete",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/chats/{{$parameter[\"chat-id\"]}}/messages/{{$parameter[\"chatMessage-id\"]}}/replies/{{$parameter[\"chatMessage-id1\"]}}/microsoft.graph.undoSoftDelete"
						}
					}
				},
				{
					"name": "Users User Chats Chat Hide For User",
					"value": "Users User Chats Chat Hide For User",
					"action": "Invoke action hideForUser",
					"description": "Hide a chat for a user.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/chats/{{$parameter[\"chat-id\"]}}/microsoft.graph.hideForUser"
						}
					}
				},
				{
					"name": "Users User Chats Chat Mark Chat Read For User",
					"value": "Users User Chats Chat Mark Chat Read For User",
					"action": "Invoke action markChatReadForUser",
					"description": "Mark a chat as read for a user.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/chats/{{$parameter[\"chat-id\"]}}/microsoft.graph.markChatReadForUser"
						}
					}
				},
				{
					"name": "Users User Chats Chat Mark Chat Unread For User",
					"value": "Users User Chats Chat Mark Chat Unread For User",
					"action": "Invoke action markChatUnreadForUser",
					"description": "Mark a chat as unread for a user.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/chats/{{$parameter[\"chat-id\"]}}/microsoft.graph.markChatUnreadForUser"
						}
					}
				},
				{
					"name": "Users User Chats Chat Send Activity Notification",
					"value": "Users User Chats Chat Send Activity Notification",
					"action": "Invoke action sendActivityNotification",
					"description": "Send an activity feed notification in scope of a chat. For more details about sending notifications and the requirements for doing so, see sending Teams activity notifications.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/chats/{{$parameter[\"chat-id\"]}}/microsoft.graph.sendActivityNotification"
						}
					}
				},
				{
					"name": "Users User Chats Chat Unhide For User",
					"value": "Users User Chats Chat Unhide For User",
					"action": "Invoke action unhideForUser",
					"description": "Unhide a chat for a user.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/chats/{{$parameter[\"chat-id\"]}}/microsoft.graph.unhideForUser"
						}
					}
				},
				{
					"name": "Users User Events Event Attachments Create Upload Session",
					"value": "Users User Events Event Attachments Create Upload Session",
					"action": "Invoke action createUploadSession",
					"description": "Create an upload session that allows an app to iteratively upload ranges of a file, so as to attach the file to the specified Outlook item. The item can be a message or event. Use this approach to attach a file if the file size is between 3 MB and 150 MB. To attach a file that's smaller than 3 MB, do a `POST` operation on the **attachments** navigation property of the Outlook item; see how to do this for a message or for an event.  As part of the response, this action returns an upload URL that you can use in subsequent sequential `PUT` queries. Request headers for each `PUT` operation let you specify the exact range of bytes to be uploaded. This allows transfer to be resumed, in case the network connection is dropped during upload.  The following are the steps to attach a file to an Outlook item using an upload session: See attach large files to Outlook messages or events for an example.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/events/{{$parameter[\"event-id\"]}}/attachments/microsoft.graph.createUploadSession"
						}
					}
				},
				{
					"name": "Users User Events Event Instances Event Attachments Create Upload Session",
					"value": "Users User Events Event Instances Event Attachments Create Upload Session",
					"action": "Invoke action createUploadSession",
					"description": "Create an upload session that allows an app to iteratively upload ranges of a file, so as to attach the file to the specified Outlook item. The item can be a message or event. Use this approach to attach a file if the file size is between 3 MB and 150 MB. To attach a file that's smaller than 3 MB, do a `POST` operation on the **attachments** navigation property of the Outlook item; see how to do this for a message or for an event.  As part of the response, this action returns an upload URL that you can use in subsequent sequential `PUT` queries. Request headers for each `PUT` operation let you specify the exact range of bytes to be uploaded. This allows transfer to be resumed, in case the network connection is dropped during upload.  The following are the steps to attach a file to an Outlook item using an upload session: See attach large files to Outlook messages or events for an example.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/events/{{$parameter[\"event-id\"]}}/instances/{{$parameter[\"event-id1\"]}}/attachments/microsoft.graph.createUploadSession"
						}
					}
				},
				{
					"name": "Users User Events Event Instances Event Accept",
					"value": "Users User Events Event Instances Event Accept",
					"action": "Invoke action accept",
					"description": "Accept the specified event in a user calendar.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/events/{{$parameter[\"event-id\"]}}/instances/{{$parameter[\"event-id1\"]}}/microsoft.graph.accept"
						}
					}
				},
				{
					"name": "Users User Events Event Instances Event Cancel",
					"value": "Users User Events Event Instances Event Cancel",
					"action": "Invoke action cancel",
					"description": "This action allows the organizer of a meeting to send a cancellation message and cancel the event.  The action moves the event to the Deleted Items folder. The organizer can also cancel an occurrence of a recurring meeting \nby providing the occurrence event ID. An attendee calling this action gets an error (HTTP 400 Bad Request), with the following\nerror message: 'Your request can't be completed. You need to be an organizer to cancel a meeting.' This action differs from Delete in that **Cancel** is available to only the organizer, and lets\nthe organizer send a custom message to the attendees about the cancellation.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/events/{{$parameter[\"event-id\"]}}/instances/{{$parameter[\"event-id1\"]}}/microsoft.graph.cancel"
						}
					}
				},
				{
					"name": "Users User Events Event Instances Event Decline",
					"value": "Users User Events Event Instances Event Decline",
					"action": "Invoke action decline",
					"description": "Decline invitation to the specified event in a user calendar. If the event allows proposals for new times, on declining the event, an invitee can choose to suggest an alternative time by including the **proposedNewTime** parameter. For more information on how to propose a time, and how to receive and accept a new time proposal, see Propose new meeting times.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/events/{{$parameter[\"event-id\"]}}/instances/{{$parameter[\"event-id1\"]}}/microsoft.graph.decline"
						}
					}
				},
				{
					"name": "Users User Events Event Instances Event Dismiss Reminder",
					"value": "Users User Events Event Instances Event Dismiss Reminder",
					"action": "Invoke action dismissReminder",
					"description": "Dismiss a reminder that has been triggered for an event in a user calendar.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/events/{{$parameter[\"event-id\"]}}/instances/{{$parameter[\"event-id1\"]}}/microsoft.graph.dismissReminder"
						}
					}
				},
				{
					"name": "Users User Events Event Instances Event Forward",
					"value": "Users User Events Event Instances Event Forward",
					"action": "Invoke action forward",
					"description": "This action allows the organizer or attendee of a meeting event to forward the \nmeeting request to a new recipient.  If the meeting event is forwarded from an attendee's Microsoft 365 mailbox to another recipient, this action \nalso sends a message to notify the organizer of the forwarding, and adds the recipient to the organizer's \ncopy of the meeting event. This convenience is not available when forwarding from an Outlook.com account.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/events/{{$parameter[\"event-id\"]}}/instances/{{$parameter[\"event-id1\"]}}/microsoft.graph.forward"
						}
					}
				},
				{
					"name": "Users User Events Event Instances Event Snooze Reminder",
					"value": "Users User Events Event Instances Event Snooze Reminder",
					"action": "Invoke action snoozeReminder",
					"description": "Postpone a reminder for an event in a user calendar until a new time.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/events/{{$parameter[\"event-id\"]}}/instances/{{$parameter[\"event-id1\"]}}/microsoft.graph.snoozeReminder"
						}
					}
				},
				{
					"name": "Users User Events Event Instances Event Tentatively Accept",
					"value": "Users User Events Event Instances Event Tentatively Accept",
					"action": "Invoke action tentativelyAccept",
					"description": "Tentatively accept the specified event in a user calendar. If the event allows proposals for new times, on responding tentative to the event, an invitee can choose to suggest an alternative time by including the **proposedNewTime** parameter. For more information on how to propose a time, and how to receive and accept a new time proposal, see Propose new meeting times.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/events/{{$parameter[\"event-id\"]}}/instances/{{$parameter[\"event-id1\"]}}/microsoft.graph.tentativelyAccept"
						}
					}
				},
				{
					"name": "Users User Events Event Accept",
					"value": "Users User Events Event Accept",
					"action": "Invoke action accept",
					"description": "Accept the specified event in a user calendar.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/events/{{$parameter[\"event-id\"]}}/microsoft.graph.accept"
						}
					}
				},
				{
					"name": "Users User Events Event Cancel",
					"value": "Users User Events Event Cancel",
					"action": "Invoke action cancel",
					"description": "This action allows the organizer of a meeting to send a cancellation message and cancel the event.  The action moves the event to the Deleted Items folder. The organizer can also cancel an occurrence of a recurring meeting \nby providing the occurrence event ID. An attendee calling this action gets an error (HTTP 400 Bad Request), with the following\nerror message: 'Your request can't be completed. You need to be an organizer to cancel a meeting.' This action differs from Delete in that **Cancel** is available to only the organizer, and lets\nthe organizer send a custom message to the attendees about the cancellation.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/events/{{$parameter[\"event-id\"]}}/microsoft.graph.cancel"
						}
					}
				},
				{
					"name": "Users User Events Event Decline",
					"value": "Users User Events Event Decline",
					"action": "Invoke action decline",
					"description": "Decline invitation to the specified event in a user calendar. If the event allows proposals for new times, on declining the event, an invitee can choose to suggest an alternative time by including the **proposedNewTime** parameter. For more information on how to propose a time, and how to receive and accept a new time proposal, see Propose new meeting times.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/events/{{$parameter[\"event-id\"]}}/microsoft.graph.decline"
						}
					}
				},
				{
					"name": "Users User Events Event Dismiss Reminder",
					"value": "Users User Events Event Dismiss Reminder",
					"action": "Invoke action dismissReminder",
					"description": "Dismiss a reminder that has been triggered for an event in a user calendar.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/events/{{$parameter[\"event-id\"]}}/microsoft.graph.dismissReminder"
						}
					}
				},
				{
					"name": "Users User Events Event Forward",
					"value": "Users User Events Event Forward",
					"action": "Invoke action forward",
					"description": "This action allows the organizer or attendee of a meeting event to forward the \nmeeting request to a new recipient.  If the meeting event is forwarded from an attendee's Microsoft 365 mailbox to another recipient, this action \nalso sends a message to notify the organizer of the forwarding, and adds the recipient to the organizer's \ncopy of the meeting event. This convenience is not available when forwarding from an Outlook.com account.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/events/{{$parameter[\"event-id\"]}}/microsoft.graph.forward"
						}
					}
				},
				{
					"name": "Users User Events Event Snooze Reminder",
					"value": "Users User Events Event Snooze Reminder",
					"action": "Invoke action snoozeReminder",
					"description": "Postpone a reminder for an event in a user calendar until a new time.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/events/{{$parameter[\"event-id\"]}}/microsoft.graph.snoozeReminder"
						}
					}
				},
				{
					"name": "Users User Events Event Tentatively Accept",
					"value": "Users User Events Event Tentatively Accept",
					"action": "Invoke action tentativelyAccept",
					"description": "Tentatively accept the specified event in a user calendar. If the event allows proposals for new times, on responding tentative to the event, an invitee can choose to suggest an alternative time by including the **proposedNewTime** parameter. For more information on how to propose a time, and how to receive and accept a new time proposal, see Propose new meeting times.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/events/{{$parameter[\"event-id\"]}}/microsoft.graph.tentativelyAccept"
						}
					}
				},
				{
					"name": "Users User Joined Teams Team Channels Channel Members Add",
					"value": "Users User Joined Teams Team Channels Channel Members Add",
					"action": "Invoke action add",
					"description": "Add multiple members in a single request to a team. The response provides details about which memberships could and couldn't be created.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/channels/{{$parameter[\"channel-id\"]}}/members/microsoft.graph.add"
						}
					}
				},
				{
					"name": "Users User Joined Teams Team Channels Channel Messages Chat Message Soft Delete",
					"value": "Users User Joined Teams Team Channels Channel Messages Chat Message Soft Delete",
					"action": "Invoke action softDelete",
					"description": "Invoke action softDelete",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/channels/{{$parameter[\"channel-id\"]}}/messages/{{$parameter[\"chatMessage-id\"]}}/microsoft.graph.softDelete"
						}
					}
				},
				{
					"name": "Users User Joined Teams Team Channels Channel Messages Chat Message Undo Soft Delete",
					"value": "Users User Joined Teams Team Channels Channel Messages Chat Message Undo Soft Delete",
					"action": "Invoke action undoSoftDelete",
					"description": "Invoke action undoSoftDelete",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/channels/{{$parameter[\"channel-id\"]}}/messages/{{$parameter[\"chatMessage-id\"]}}/microsoft.graph.undoSoftDelete"
						}
					}
				},
				{
					"name": "Users User Joined Teams Team Channels Channel Messages Chat Message Replies Chat Message Soft Delete",
					"value": "Users User Joined Teams Team Channels Channel Messages Chat Message Replies Chat Message Soft Delete",
					"action": "Invoke action softDelete",
					"description": "Invoke action softDelete",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/channels/{{$parameter[\"channel-id\"]}}/messages/{{$parameter[\"chatMessage-id\"]}}/replies/{{$parameter[\"chatMessage-id1\"]}}/microsoft.graph.softDelete"
						}
					}
				},
				{
					"name": "Users User Joined Teams Team Channels Channel Messages Chat Message Replies Chat Message Undo Soft Delete",
					"value": "Users User Joined Teams Team Channels Channel Messages Chat Message Replies Chat Message Undo Soft Delete",
					"action": "Invoke action undoSoftDelete",
					"description": "Invoke action undoSoftDelete",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/channels/{{$parameter[\"channel-id\"]}}/messages/{{$parameter[\"chatMessage-id\"]}}/replies/{{$parameter[\"chatMessage-id1\"]}}/microsoft.graph.undoSoftDelete"
						}
					}
				},
				{
					"name": "Users User Joined Teams Team Channels Channel Complete Migration",
					"value": "Users User Joined Teams Team Channels Channel Complete Migration",
					"action": "Invoke action completeMigration",
					"description": "Complete the message migration process by removing `migration mode` from a channel in a team. `Migration mode` is a special state that prevents certain operations, like sending messages and adding members, during the data migration process. After a **completeMigration** request is made, you cannot import additional messages into the team. You can add members to the team after the request returns a successful response.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/channels/{{$parameter[\"channel-id\"]}}/microsoft.graph.completeMigration"
						}
					}
				},
				{
					"name": "Users User Joined Teams Team Channels Channel Provision Email",
					"value": "Users User Joined Teams Team Channels Channel Provision Email",
					"action": "Invoke action provisionEmail",
					"description": "Provision an email address for a channel. Microsoft Teams doesn't automatically provision an email address for a **channel** by default. To have Teams provision an email address, you can call **provisionEmail**, or through the Teams user interface, select **Get email address**, which triggers Teams to generate an email address if it has not already provisioned one. To remove the email address of a **channel**, use the removeEmail method.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/channels/{{$parameter[\"channel-id\"]}}/microsoft.graph.provisionEmail"
						}
					}
				},
				{
					"name": "Users User Joined Teams Team Channels Channel Remove Email",
					"value": "Users User Joined Teams Team Channels Channel Remove Email",
					"action": "Invoke action removeEmail",
					"description": "Remove the email address of a channel. You can remove an email address only if it was provisioned using the provisionEmail method or through the Microsoft Teams client.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/channels/{{$parameter[\"channel-id\"]}}/microsoft.graph.removeEmail"
						}
					}
				},
				{
					"name": "Users User Joined Teams Team Installed Apps Teams App Installation Upgrade",
					"value": "Users User Joined Teams Team Installed Apps Teams App Installation Upgrade",
					"action": "Invoke action upgrade",
					"description": "Upgrade an app installation within a chat.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/installedApps/{{$parameter[\"teamsAppInstallation-id\"]}}/microsoft.graph.upgrade"
						}
					}
				},
				{
					"name": "Users User Joined Teams Team Members Add",
					"value": "Users User Joined Teams Team Members Add",
					"action": "Invoke action add",
					"description": "Add multiple members in a single request to a team. The response provides details about which memberships could and couldn't be created.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/members/microsoft.graph.add"
						}
					}
				},
				{
					"name": "Users User Joined Teams Team Archive",
					"value": "Users User Joined Teams Team Archive",
					"action": "Invoke action archive",
					"description": "Archive the specified team. \nWhen a team is archived, users can no longer send or like messages on any channel in the team, edit the team's name, description, or other settings, or in general make most changes to the team.\nMembership changes to the team continue to be allowed. Archiving is an async operation. A team is archived once the async operation completes successfully, which may occur subsequent to a response from this API. To archive a team, the team and group must have an owner. To restore a team from its archived state, use the API to unarchive.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/microsoft.graph.archive"
						}
					}
				},
				{
					"name": "Users User Joined Teams Team Clone",
					"value": "Users User Joined Teams Team Clone",
					"action": "Invoke action clone",
					"description": "Create a copy of a team. This operation also creates a copy of the corresponding group.\nYou can specify which parts of the team to clone: When tabs are cloned, they are put into an unconfigured state \n-- they are displayed on the tab bar in Microsoft Teams, and the first time you open them, you'll go through the configuration screen. \n(If the person opening the tab does not have permission to configure apps, they will see a message explaining that the tab hasn't been configured.) Cloning is a long-running operation.\nAfter the POST clone returns, you need to GET the operation to see if it's 'running' or 'succeeded' or 'failed'. \nYou should continue to GET until the status is not 'running'. \nThe recommended delay between GETs is 5 seconds.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/microsoft.graph.clone"
						}
					}
				},
				{
					"name": "Users User Joined Teams Team Complete Migration",
					"value": "Users User Joined Teams Team Complete Migration",
					"action": "Invoke action completeMigration",
					"description": "Complete the message migration process by removing `migration mode` from a team. `Migration mode` is a special state where certain operations are barred, like message POST and membership operations during the data migration process. After a **completeMigration** request is made, you cannot import additional messages into the team. You can add members to the team after the request returns a successful response.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/microsoft.graph.completeMigration"
						}
					}
				},
				{
					"name": "Users User Joined Teams Team Send Activity Notification",
					"value": "Users User Joined Teams Team Send Activity Notification",
					"action": "Invoke action sendActivityNotification",
					"description": "Send an activity feed notification in the scope of a team. For more details about sending notifications and the requirements for doing so, see\nsending Teams activity notifications.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/microsoft.graph.sendActivityNotification"
						}
					}
				},
				{
					"name": "Users User Joined Teams Team Unarchive",
					"value": "Users User Joined Teams Team Unarchive",
					"action": "Invoke action unarchive",
					"description": "Restore an archived team. This restores users' ability to send messages and edit the team, abiding by tenant and team settings. Teams are archived using the archive API. Unarchiving is an async operation. A team is unarchived once the async operation completes successfully, which may occur subsequent to a response from this API.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/microsoft.graph.unarchive"
						}
					}
				},
				{
					"name": "Users User Joined Teams Team Primary Channel Members Add",
					"value": "Users User Joined Teams Team Primary Channel Members Add",
					"action": "Invoke action add",
					"description": "Add multiple members in a single request to a team. The response provides details about which memberships could and couldn't be created.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/primaryChannel/members/microsoft.graph.add"
						}
					}
				},
				{
					"name": "Users User Joined Teams Team Primary Channel Messages Chat Message Soft Delete",
					"value": "Users User Joined Teams Team Primary Channel Messages Chat Message Soft Delete",
					"action": "Invoke action softDelete",
					"description": "Invoke action softDelete",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/primaryChannel/messages/{{$parameter[\"chatMessage-id\"]}}/microsoft.graph.softDelete"
						}
					}
				},
				{
					"name": "Users User Joined Teams Team Primary Channel Messages Chat Message Undo Soft Delete",
					"value": "Users User Joined Teams Team Primary Channel Messages Chat Message Undo Soft Delete",
					"action": "Invoke action undoSoftDelete",
					"description": "Invoke action undoSoftDelete",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/primaryChannel/messages/{{$parameter[\"chatMessage-id\"]}}/microsoft.graph.undoSoftDelete"
						}
					}
				},
				{
					"name": "Users User Joined Teams Team Primary Channel Messages Chat Message Replies Chat Message Soft Delete",
					"value": "Users User Joined Teams Team Primary Channel Messages Chat Message Replies Chat Message Soft Delete",
					"action": "Invoke action softDelete",
					"description": "Invoke action softDelete",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/primaryChannel/messages/{{$parameter[\"chatMessage-id\"]}}/replies/{{$parameter[\"chatMessage-id1\"]}}/microsoft.graph.softDelete"
						}
					}
				},
				{
					"name": "Users User Joined Teams Team Primary Channel Messages Chat Message Replies Chat Message Undo Soft Delete",
					"value": "Users User Joined Teams Team Primary Channel Messages Chat Message Replies Chat Message Undo Soft Delete",
					"action": "Invoke action undoSoftDelete",
					"description": "Invoke action undoSoftDelete",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/primaryChannel/messages/{{$parameter[\"chatMessage-id\"]}}/replies/{{$parameter[\"chatMessage-id1\"]}}/microsoft.graph.undoSoftDelete"
						}
					}
				},
				{
					"name": "Users User Joined Teams Team Primary Channel Complete Migration",
					"value": "Users User Joined Teams Team Primary Channel Complete Migration",
					"action": "Invoke action completeMigration",
					"description": "Complete the message migration process by removing `migration mode` from a channel in a team. `Migration mode` is a special state that prevents certain operations, like sending messages and adding members, during the data migration process. After a **completeMigration** request is made, you cannot import additional messages into the team. You can add members to the team after the request returns a successful response.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/primaryChannel/microsoft.graph.completeMigration"
						}
					}
				},
				{
					"name": "Users User Joined Teams Team Primary Channel Provision Email",
					"value": "Users User Joined Teams Team Primary Channel Provision Email",
					"action": "Invoke action provisionEmail",
					"description": "Provision an email address for a channel. Microsoft Teams doesn't automatically provision an email address for a **channel** by default. To have Teams provision an email address, you can call **provisionEmail**, or through the Teams user interface, select **Get email address**, which triggers Teams to generate an email address if it has not already provisioned one. To remove the email address of a **channel**, use the removeEmail method.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/primaryChannel/microsoft.graph.provisionEmail"
						}
					}
				},
				{
					"name": "Users User Joined Teams Team Primary Channel Remove Email",
					"value": "Users User Joined Teams Team Primary Channel Remove Email",
					"action": "Invoke action removeEmail",
					"description": "Remove the email address of a channel. You can remove an email address only if it was provisioned using the provisionEmail method or through the Microsoft Teams client.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/primaryChannel/microsoft.graph.removeEmail"
						}
					}
				},
				{
					"name": "Users User Joined Teams Team Schedule Share",
					"value": "Users User Joined Teams Team Schedule Share",
					"action": "Invoke action share",
					"description": "Share a schedule time range with schedule members.\nMake the collections of shift, openshift and timeOff items in the specified time range of the schedule viewable by the specified team members, including employees and managers.\nEach shift, openshift and timeOff instance in a schedule supports a draft version and a shared version of the item. The draft version is viewable by only managers, and the shared version is viewable by employees and managers. For each shift, openshift and timeOff instance in the specified time range, the share action updates the shared version from the draft version, so that in addition to managers, employees can also view the most current information about the item. The **notifyTeam** parameter further specifies which employees can view the item.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/joinedTeams/{{$parameter[\"team-id\"]}}/schedule/microsoft.graph.share"
						}
					}
				},
				{
					"name": "Users User Mail Folders Mail Folder Child Folders Mail Folder Messages Message Attachments Create Upload Session",
					"value": "Users User Mail Folders Mail Folder Child Folders Mail Folder Messages Message Attachments Create Upload Session",
					"action": "Invoke action createUploadSession",
					"description": "Create an upload session that allows an app to iteratively upload ranges of a file, so as to attach the file to the specified Outlook item. The item can be a message or event. Use this approach to attach a file if the file size is between 3 MB and 150 MB. To attach a file that's smaller than 3 MB, do a `POST` operation on the **attachments** navigation property of the Outlook item; see how to do this for a message or for an event.  As part of the response, this action returns an upload URL that you can use in subsequent sequential `PUT` queries. Request headers for each `PUT` operation let you specify the exact range of bytes to be uploaded. This allows transfer to be resumed, in case the network connection is dropped during upload.  The following are the steps to attach a file to an Outlook item using an upload session: See attach large files to Outlook messages or events for an example.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/mailFolders/{{$parameter[\"mailFolder-id\"]}}/childFolders/{{$parameter[\"mailFolder-id1\"]}}/messages/{{$parameter[\"message-id\"]}}/attachments/microsoft.graph.createUploadSession"
						}
					}
				},
				{
					"name": "Users User Mail Folders Mail Folder Child Folders Mail Folder Messages Message Copy",
					"value": "Users User Mail Folders Mail Folder Child Folders Mail Folder Messages Message Copy",
					"action": "Invoke action copy",
					"description": "Copy a message to a folder within the user's mailbox.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/mailFolders/{{$parameter[\"mailFolder-id\"]}}/childFolders/{{$parameter[\"mailFolder-id1\"]}}/messages/{{$parameter[\"message-id\"]}}/microsoft.graph.copy"
						}
					}
				},
				{
					"name": "Users User Mail Folders Mail Folder Child Folders Mail Folder Messages Message Create Forward",
					"value": "Users User Mail Folders Mail Folder Child Folders Mail Folder Messages Message Create Forward",
					"action": "Invoke action createForward",
					"description": "Create a draft to forward an existing message, in either JSON or MIME format. When using JSON format, you can:\n- Specify either a comment or the **body** property of the `message` parameter. Specifying both will return an HTTP 400 Bad Request error.\n- Specify either the `toRecipients` parameter or the **toRecipients** property of the `message` parameter. Specifying both or specifying neither will return an HTTP 400 Bad Request error.\n- Update the draft later to add content to the **body** or change other message properties. When using MIME format:\n- Provide the applicable Internet message headers and the MIME content, all encoded in **base64** format in the request body.\n- Add any attachments and S/MIME properties to the MIME content. Send the draft message in a subsequent operation. Alternatively, forward a message in a single operation.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/mailFolders/{{$parameter[\"mailFolder-id\"]}}/childFolders/{{$parameter[\"mailFolder-id1\"]}}/messages/{{$parameter[\"message-id\"]}}/microsoft.graph.createForward"
						}
					}
				},
				{
					"name": "Users User Mail Folders Mail Folder Child Folders Mail Folder Messages Message Create Reply",
					"value": "Users User Mail Folders Mail Folder Child Folders Mail Folder Messages Message Create Reply",
					"action": "Invoke action createReply",
					"description": "Create a draft to reply to the sender of a message in either JSON or MIME format. When using JSON format:\n- Specify either a comment or the **body** property of the `message` parameter. Specifying both will return an HTTP 400 Bad Request error.\n- If **replyTo** is specified in the original message, per Internet Message Format (RFC 2822), you should send the reply to the recipients in **replyTo**, and not the recipients in **from**.\n- You can update the draft later to add reply content to the **body** or change other message properties. When using MIME format:\n- Provide the applicable Internet message headers and the MIME content, all encoded in **base64** format in the request body.\n- Add any attachments and S/MIME properties to the MIME content. Send the draft message in a subsequent operation. Alternatively, reply to a message in a single operation.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/mailFolders/{{$parameter[\"mailFolder-id\"]}}/childFolders/{{$parameter[\"mailFolder-id1\"]}}/messages/{{$parameter[\"message-id\"]}}/microsoft.graph.createReply"
						}
					}
				},
				{
					"name": "Users User Mail Folders Mail Folder Child Folders Mail Folder Messages Message Create Reply All",
					"value": "Users User Mail Folders Mail Folder Child Folders Mail Folder Messages Message Create Reply All",
					"action": "Invoke action createReplyAll",
					"description": "Create a draft to reply to the sender and all recipients of a message in either JSON or MIME format.  When using JSON format:\n- Specify either a comment or the **body** property of the `message` parameter. Specifying both will return an HTTP 400 Bad Request error.\n- If the original message specifies a recipient in the **replyTo** property, per Internet Message Format (RFC 2822), you should send the reply to the recipients in the **replyTo** and **toRecipients** properties, and not the recipients in the **from** and **toRecipients** properties. \n- You can update the draft later to add reply content to the **body** or change other message properties. When using MIME format:\n- Provide the applicable Internet message headers and the MIME content, all encoded in **base64** format in the request body.\n- Add any attachments and S/MIME properties to the MIME content. Send the draft message in a subsequent operation. Alternatively, reply-all to a message in a single action.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/mailFolders/{{$parameter[\"mailFolder-id\"]}}/childFolders/{{$parameter[\"mailFolder-id1\"]}}/messages/{{$parameter[\"message-id\"]}}/microsoft.graph.createReplyAll"
						}
					}
				},
				{
					"name": "Users User Mail Folders Mail Folder Child Folders Mail Folder Messages Message Forward",
					"value": "Users User Mail Folders Mail Folder Child Folders Mail Folder Messages Message Forward",
					"action": "Invoke action forward",
					"description": "Forward a message using either JSON or MIME format. When using JSON format, you can:\n- Specify either a comment or the **body** property of the `message` parameter. Specifying both will return an HTTP 400 Bad Request error.\n- Specify either the `toRecipients` parameter or the **toRecipients** property of the `message` parameter. Specifying both or specifying neither will return an HTTP 400 Bad Request error. When using MIME format:\n- Provide the applicable Internet message headers and the MIME content, all encoded in **base64** format in the request body.\n- Add any attachments and S/MIME properties to the MIME content. This method saves the message in the **Sent Items** folder. Alternatively, create a draft to forward a message, and send it later.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/mailFolders/{{$parameter[\"mailFolder-id\"]}}/childFolders/{{$parameter[\"mailFolder-id1\"]}}/messages/{{$parameter[\"message-id\"]}}/microsoft.graph.forward"
						}
					}
				},
				{
					"name": "Users User Mail Folders Mail Folder Child Folders Mail Folder Messages Message Move",
					"value": "Users User Mail Folders Mail Folder Child Folders Mail Folder Messages Message Move",
					"action": "Invoke action move",
					"description": "Move a message to another folder within the specified user's mailbox. This creates a new copy of the message in the destination folder and removes the original message.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/mailFolders/{{$parameter[\"mailFolder-id\"]}}/childFolders/{{$parameter[\"mailFolder-id1\"]}}/messages/{{$parameter[\"message-id\"]}}/microsoft.graph.move"
						}
					}
				},
				{
					"name": "Users User Mail Folders Mail Folder Child Folders Mail Folder Messages Message Reply",
					"value": "Users User Mail Folders Mail Folder Child Folders Mail Folder Messages Message Reply",
					"action": "Invoke action reply",
					"description": "Reply to the sender of a message using either JSON or MIME format. When using JSON format:\n* Specify either a comment or the **body** property of the `message` parameter. Specifying both will return an HTTP `400 Bad Request` error.\n* If the original message specifies a recipient in the **replyTo** property, per Internet Message Format (RFC 2822), send the reply to the recipients in **replyTo** and not the recipient in the **from** property. When using MIME format:\n- Provide the applicable Internet message headers and the MIME content, all encoded in **base64** format in the request body.\n- Add any attachments and S/MIME properties to the MIME content. This method saves the message in the **Sent Items** folder. Alternatively, create a draft to reply to an existing message and send it later.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/mailFolders/{{$parameter[\"mailFolder-id\"]}}/childFolders/{{$parameter[\"mailFolder-id1\"]}}/messages/{{$parameter[\"message-id\"]}}/microsoft.graph.reply"
						}
					}
				},
				{
					"name": "Users User Mail Folders Mail Folder Child Folders Mail Folder Messages Message Reply All",
					"value": "Users User Mail Folders Mail Folder Child Folders Mail Folder Messages Message Reply All",
					"action": "Invoke action replyAll",
					"description": "Reply to all recipients of a message using either JSON or MIME format. When using JSON format:\n- Specify either a comment or the **body** property of the `message` parameter. Specifying both will return an HTTP 400 Bad Request error.\n- If the original message specifies a recipient in the **replyTo** property, per Internet Message Format (RFC 2822), send the reply to the recipients in **replyTo** and not the recipient in the **from** property. When using MIME format:\n- Provide the applicable Internet message headers and the MIME content, all encoded in **base64** format in the request body.\n- Add any attachments and S/MIME properties to the MIME content. This method saves the message in the **Sent Items** folder. Alternatively, create a draft to reply-all to a message and send it later.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/mailFolders/{{$parameter[\"mailFolder-id\"]}}/childFolders/{{$parameter[\"mailFolder-id1\"]}}/messages/{{$parameter[\"message-id\"]}}/microsoft.graph.replyAll"
						}
					}
				},
				{
					"name": "Users User Mail Folders Mail Folder Child Folders Mail Folder Messages Message Send",
					"value": "Users User Mail Folders Mail Folder Child Folders Mail Folder Messages Message Send",
					"action": "Invoke action send",
					"description": "Send an existing draft message.  The draft message can be a new message draft, reply draft, reply-all draft, or a forward draft. This method saves the message in the **Sent Items** folder. Alternatively, send a new message in a single operation.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/mailFolders/{{$parameter[\"mailFolder-id\"]}}/childFolders/{{$parameter[\"mailFolder-id1\"]}}/messages/{{$parameter[\"message-id\"]}}/microsoft.graph.send"
						}
					}
				},
				{
					"name": "Users User Mail Folders Mail Folder Child Folders Mail Folder Copy",
					"value": "Users User Mail Folders Mail Folder Child Folders Mail Folder Copy",
					"action": "Invoke action copy",
					"description": "Copy a mailfolder and its contents to another mailfolder.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/mailFolders/{{$parameter[\"mailFolder-id\"]}}/childFolders/{{$parameter[\"mailFolder-id1\"]}}/microsoft.graph.copy"
						}
					}
				},
				{
					"name": "Users User Mail Folders Mail Folder Child Folders Mail Folder Move",
					"value": "Users User Mail Folders Mail Folder Child Folders Mail Folder Move",
					"action": "Invoke action move",
					"description": "Move a mailfolder and its contents to another mailfolder.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/mailFolders/{{$parameter[\"mailFolder-id\"]}}/childFolders/{{$parameter[\"mailFolder-id1\"]}}/microsoft.graph.move"
						}
					}
				},
				{
					"name": "Users User Mail Folders Mail Folder Messages Message Attachments Create Upload Session",
					"value": "Users User Mail Folders Mail Folder Messages Message Attachments Create Upload Session",
					"action": "Invoke action createUploadSession",
					"description": "Create an upload session that allows an app to iteratively upload ranges of a file, so as to attach the file to the specified Outlook item. The item can be a message or event. Use this approach to attach a file if the file size is between 3 MB and 150 MB. To attach a file that's smaller than 3 MB, do a `POST` operation on the **attachments** navigation property of the Outlook item; see how to do this for a message or for an event.  As part of the response, this action returns an upload URL that you can use in subsequent sequential `PUT` queries. Request headers for each `PUT` operation let you specify the exact range of bytes to be uploaded. This allows transfer to be resumed, in case the network connection is dropped during upload.  The following are the steps to attach a file to an Outlook item using an upload session: See attach large files to Outlook messages or events for an example.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/mailFolders/{{$parameter[\"mailFolder-id\"]}}/messages/{{$parameter[\"message-id\"]}}/attachments/microsoft.graph.createUploadSession"
						}
					}
				},
				{
					"name": "Users User Mail Folders Mail Folder Messages Message Copy",
					"value": "Users User Mail Folders Mail Folder Messages Message Copy",
					"action": "Invoke action copy",
					"description": "Copy a message to a folder within the user's mailbox.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/mailFolders/{{$parameter[\"mailFolder-id\"]}}/messages/{{$parameter[\"message-id\"]}}/microsoft.graph.copy"
						}
					}
				},
				{
					"name": "Users User Mail Folders Mail Folder Messages Message Create Forward",
					"value": "Users User Mail Folders Mail Folder Messages Message Create Forward",
					"action": "Invoke action createForward",
					"description": "Create a draft to forward an existing message, in either JSON or MIME format. When using JSON format, you can:\n- Specify either a comment or the **body** property of the `message` parameter. Specifying both will return an HTTP 400 Bad Request error.\n- Specify either the `toRecipients` parameter or the **toRecipients** property of the `message` parameter. Specifying both or specifying neither will return an HTTP 400 Bad Request error.\n- Update the draft later to add content to the **body** or change other message properties. When using MIME format:\n- Provide the applicable Internet message headers and the MIME content, all encoded in **base64** format in the request body.\n- Add any attachments and S/MIME properties to the MIME content. Send the draft message in a subsequent operation. Alternatively, forward a message in a single operation.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/mailFolders/{{$parameter[\"mailFolder-id\"]}}/messages/{{$parameter[\"message-id\"]}}/microsoft.graph.createForward"
						}
					}
				},
				{
					"name": "Users User Mail Folders Mail Folder Messages Message Create Reply",
					"value": "Users User Mail Folders Mail Folder Messages Message Create Reply",
					"action": "Invoke action createReply",
					"description": "Create a draft to reply to the sender of a message in either JSON or MIME format. When using JSON format:\n- Specify either a comment or the **body** property of the `message` parameter. Specifying both will return an HTTP 400 Bad Request error.\n- If **replyTo** is specified in the original message, per Internet Message Format (RFC 2822), you should send the reply to the recipients in **replyTo**, and not the recipients in **from**.\n- You can update the draft later to add reply content to the **body** or change other message properties. When using MIME format:\n- Provide the applicable Internet message headers and the MIME content, all encoded in **base64** format in the request body.\n- Add any attachments and S/MIME properties to the MIME content. Send the draft message in a subsequent operation. Alternatively, reply to a message in a single operation.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/mailFolders/{{$parameter[\"mailFolder-id\"]}}/messages/{{$parameter[\"message-id\"]}}/microsoft.graph.createReply"
						}
					}
				},
				{
					"name": "Users User Mail Folders Mail Folder Messages Message Create Reply All",
					"value": "Users User Mail Folders Mail Folder Messages Message Create Reply All",
					"action": "Invoke action createReplyAll",
					"description": "Create a draft to reply to the sender and all recipients of a message in either JSON or MIME format.  When using JSON format:\n- Specify either a comment or the **body** property of the `message` parameter. Specifying both will return an HTTP 400 Bad Request error.\n- If the original message specifies a recipient in the **replyTo** property, per Internet Message Format (RFC 2822), you should send the reply to the recipients in the **replyTo** and **toRecipients** properties, and not the recipients in the **from** and **toRecipients** properties. \n- You can update the draft later to add reply content to the **body** or change other message properties. When using MIME format:\n- Provide the applicable Internet message headers and the MIME content, all encoded in **base64** format in the request body.\n- Add any attachments and S/MIME properties to the MIME content. Send the draft message in a subsequent operation. Alternatively, reply-all to a message in a single action.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/mailFolders/{{$parameter[\"mailFolder-id\"]}}/messages/{{$parameter[\"message-id\"]}}/microsoft.graph.createReplyAll"
						}
					}
				},
				{
					"name": "Users User Mail Folders Mail Folder Messages Message Forward",
					"value": "Users User Mail Folders Mail Folder Messages Message Forward",
					"action": "Invoke action forward",
					"description": "Forward a message using either JSON or MIME format. When using JSON format, you can:\n- Specify either a comment or the **body** property of the `message` parameter. Specifying both will return an HTTP 400 Bad Request error.\n- Specify either the `toRecipients` parameter or the **toRecipients** property of the `message` parameter. Specifying both or specifying neither will return an HTTP 400 Bad Request error. When using MIME format:\n- Provide the applicable Internet message headers and the MIME content, all encoded in **base64** format in the request body.\n- Add any attachments and S/MIME properties to the MIME content. This method saves the message in the **Sent Items** folder. Alternatively, create a draft to forward a message, and send it later.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/mailFolders/{{$parameter[\"mailFolder-id\"]}}/messages/{{$parameter[\"message-id\"]}}/microsoft.graph.forward"
						}
					}
				},
				{
					"name": "Users User Mail Folders Mail Folder Messages Message Move",
					"value": "Users User Mail Folders Mail Folder Messages Message Move",
					"action": "Invoke action move",
					"description": "Move a message to another folder within the specified user's mailbox. This creates a new copy of the message in the destination folder and removes the original message.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/mailFolders/{{$parameter[\"mailFolder-id\"]}}/messages/{{$parameter[\"message-id\"]}}/microsoft.graph.move"
						}
					}
				},
				{
					"name": "Users User Mail Folders Mail Folder Messages Message Reply",
					"value": "Users User Mail Folders Mail Folder Messages Message Reply",
					"action": "Invoke action reply",
					"description": "Reply to the sender of a message using either JSON or MIME format. When using JSON format:\n* Specify either a comment or the **body** property of the `message` parameter. Specifying both will return an HTTP `400 Bad Request` error.\n* If the original message specifies a recipient in the **replyTo** property, per Internet Message Format (RFC 2822), send the reply to the recipients in **replyTo** and not the recipient in the **from** property. When using MIME format:\n- Provide the applicable Internet message headers and the MIME content, all encoded in **base64** format in the request body.\n- Add any attachments and S/MIME properties to the MIME content. This method saves the message in the **Sent Items** folder. Alternatively, create a draft to reply to an existing message and send it later.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/mailFolders/{{$parameter[\"mailFolder-id\"]}}/messages/{{$parameter[\"message-id\"]}}/microsoft.graph.reply"
						}
					}
				},
				{
					"name": "Users User Mail Folders Mail Folder Messages Message Reply All",
					"value": "Users User Mail Folders Mail Folder Messages Message Reply All",
					"action": "Invoke action replyAll",
					"description": "Reply to all recipients of a message using either JSON or MIME format. When using JSON format:\n- Specify either a comment or the **body** property of the `message` parameter. Specifying both will return an HTTP 400 Bad Request error.\n- If the original message specifies a recipient in the **replyTo** property, per Internet Message Format (RFC 2822), send the reply to the recipients in **replyTo** and not the recipient in the **from** property. When using MIME format:\n- Provide the applicable Internet message headers and the MIME content, all encoded in **base64** format in the request body.\n- Add any attachments and S/MIME properties to the MIME content. This method saves the message in the **Sent Items** folder. Alternatively, create a draft to reply-all to a message and send it later.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/mailFolders/{{$parameter[\"mailFolder-id\"]}}/messages/{{$parameter[\"message-id\"]}}/microsoft.graph.replyAll"
						}
					}
				},
				{
					"name": "Users User Mail Folders Mail Folder Messages Message Send",
					"value": "Users User Mail Folders Mail Folder Messages Message Send",
					"action": "Invoke action send",
					"description": "Send an existing draft message.  The draft message can be a new message draft, reply draft, reply-all draft, or a forward draft. This method saves the message in the **Sent Items** folder. Alternatively, send a new message in a single operation.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/mailFolders/{{$parameter[\"mailFolder-id\"]}}/messages/{{$parameter[\"message-id\"]}}/microsoft.graph.send"
						}
					}
				},
				{
					"name": "Users User Mail Folders Mail Folder Copy",
					"value": "Users User Mail Folders Mail Folder Copy",
					"action": "Invoke action copy",
					"description": "Copy a mailfolder and its contents to another mailfolder.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/mailFolders/{{$parameter[\"mailFolder-id\"]}}/microsoft.graph.copy"
						}
					}
				},
				{
					"name": "Users User Mail Folders Mail Folder Move",
					"value": "Users User Mail Folders Mail Folder Move",
					"action": "Invoke action move",
					"description": "Move a mailfolder and its contents to another mailfolder.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/mailFolders/{{$parameter[\"mailFolder-id\"]}}/microsoft.graph.move"
						}
					}
				},
				{
					"name": "Users User Managed Devices Managed Device Bypass Activation Lock",
					"value": "Users User Managed Devices Managed Device Bypass Activation Lock",
					"action": "Invoke action bypassActivationLock",
					"description": "Bypass activation lock",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/managedDevices/{{$parameter[\"managedDevice-id\"]}}/microsoft.graph.bypassActivationLock"
						}
					}
				},
				{
					"name": "Users User Managed Devices Managed Device Clean Windows Device",
					"value": "Users User Managed Devices Managed Device Clean Windows Device",
					"action": "Invoke action cleanWindowsDevice",
					"description": "Clean Windows device",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/managedDevices/{{$parameter[\"managedDevice-id\"]}}/microsoft.graph.cleanWindowsDevice"
						}
					}
				},
				{
					"name": "Users User Managed Devices Managed Device Delete User From Shared Apple Device",
					"value": "Users User Managed Devices Managed Device Delete User From Shared Apple Device",
					"action": "Invoke action deleteUserFromSharedAppleDevice",
					"description": "Delete user from shared Apple device",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/managedDevices/{{$parameter[\"managedDevice-id\"]}}/microsoft.graph.deleteUserFromSharedAppleDevice"
						}
					}
				},
				{
					"name": "Users User Managed Devices Managed Device Disable Lost Mode",
					"value": "Users User Managed Devices Managed Device Disable Lost Mode",
					"action": "Invoke action disableLostMode",
					"description": "Disable lost mode",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/managedDevices/{{$parameter[\"managedDevice-id\"]}}/microsoft.graph.disableLostMode"
						}
					}
				},
				{
					"name": "Users User Managed Devices Managed Device Locate Device",
					"value": "Users User Managed Devices Managed Device Locate Device",
					"action": "Invoke action locateDevice",
					"description": "Locate a device",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/managedDevices/{{$parameter[\"managedDevice-id\"]}}/microsoft.graph.locateDevice"
						}
					}
				},
				{
					"name": "Users User Managed Devices Managed Device Logout Shared Apple Device Active User",
					"value": "Users User Managed Devices Managed Device Logout Shared Apple Device Active User",
					"action": "Invoke action logoutSharedAppleDeviceActiveUser",
					"description": "Logout shared Apple device active user",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/managedDevices/{{$parameter[\"managedDevice-id\"]}}/microsoft.graph.logoutSharedAppleDeviceActiveUser"
						}
					}
				},
				{
					"name": "Users User Managed Devices Managed Device Reboot Now",
					"value": "Users User Managed Devices Managed Device Reboot Now",
					"action": "Invoke action rebootNow",
					"description": "Reboot device",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/managedDevices/{{$parameter[\"managedDevice-id\"]}}/microsoft.graph.rebootNow"
						}
					}
				},
				{
					"name": "Users User Managed Devices Managed Device Recover Passcode",
					"value": "Users User Managed Devices Managed Device Recover Passcode",
					"action": "Invoke action recoverPasscode",
					"description": "Recover passcode",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/managedDevices/{{$parameter[\"managedDevice-id\"]}}/microsoft.graph.recoverPasscode"
						}
					}
				},
				{
					"name": "Users User Managed Devices Managed Device Remote Lock",
					"value": "Users User Managed Devices Managed Device Remote Lock",
					"action": "Invoke action remoteLock",
					"description": "Remote lock",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/managedDevices/{{$parameter[\"managedDevice-id\"]}}/microsoft.graph.remoteLock"
						}
					}
				},
				{
					"name": "Users User Managed Devices Managed Device Request Remote Assistance",
					"value": "Users User Managed Devices Managed Device Request Remote Assistance",
					"action": "Invoke action requestRemoteAssistance",
					"description": "Request remote assistance",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/managedDevices/{{$parameter[\"managedDevice-id\"]}}/microsoft.graph.requestRemoteAssistance"
						}
					}
				},
				{
					"name": "Users User Managed Devices Managed Device Reset Passcode",
					"value": "Users User Managed Devices Managed Device Reset Passcode",
					"action": "Invoke action resetPasscode",
					"description": "Reset passcode",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/managedDevices/{{$parameter[\"managedDevice-id\"]}}/microsoft.graph.resetPasscode"
						}
					}
				},
				{
					"name": "Users User Managed Devices Managed Device Retire",
					"value": "Users User Managed Devices Managed Device Retire",
					"action": "Invoke action retire",
					"description": "Retire a device",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/managedDevices/{{$parameter[\"managedDevice-id\"]}}/microsoft.graph.retire"
						}
					}
				},
				{
					"name": "Users User Managed Devices Managed Device Shut Down",
					"value": "Users User Managed Devices Managed Device Shut Down",
					"action": "Invoke action shutDown",
					"description": "Shut down device",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/managedDevices/{{$parameter[\"managedDevice-id\"]}}/microsoft.graph.shutDown"
						}
					}
				},
				{
					"name": "Users User Managed Devices Managed Device Sync Device",
					"value": "Users User Managed Devices Managed Device Sync Device",
					"action": "Invoke action syncDevice",
					"description": "Invoke action syncDevice",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/managedDevices/{{$parameter[\"managedDevice-id\"]}}/microsoft.graph.syncDevice"
						}
					}
				},
				{
					"name": "Users User Managed Devices Managed Device Update Windows Device Account",
					"value": "Users User Managed Devices Managed Device Update Windows Device Account",
					"action": "Invoke action updateWindowsDeviceAccount",
					"description": "Invoke action updateWindowsDeviceAccount",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/managedDevices/{{$parameter[\"managedDevice-id\"]}}/microsoft.graph.updateWindowsDeviceAccount"
						}
					}
				},
				{
					"name": "Users User Managed Devices Managed Device Windows Defender Scan",
					"value": "Users User Managed Devices Managed Device Windows Defender Scan",
					"action": "Invoke action windowsDefenderScan",
					"description": "Invoke action windowsDefenderScan",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/managedDevices/{{$parameter[\"managedDevice-id\"]}}/microsoft.graph.windowsDefenderScan"
						}
					}
				},
				{
					"name": "Users User Managed Devices Managed Device Windows Defender Update Signatures",
					"value": "Users User Managed Devices Managed Device Windows Defender Update Signatures",
					"action": "Invoke action windowsDefenderUpdateSignatures",
					"description": "Invoke action windowsDefenderUpdateSignatures",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/managedDevices/{{$parameter[\"managedDevice-id\"]}}/microsoft.graph.windowsDefenderUpdateSignatures"
						}
					}
				},
				{
					"name": "Users User Managed Devices Managed Device Wipe",
					"value": "Users User Managed Devices Managed Device Wipe",
					"action": "Invoke action wipe",
					"description": "Wipe a device",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/managedDevices/{{$parameter[\"managedDevice-id\"]}}/microsoft.graph.wipe"
						}
					}
				},
				{
					"name": "Users User Messages Message Attachments Create Upload Session",
					"value": "Users User Messages Message Attachments Create Upload Session",
					"action": "Invoke action createUploadSession",
					"description": "Create an upload session that allows an app to iteratively upload ranges of a file, so as to attach the file to the specified Outlook item. The item can be a message or event. Use this approach to attach a file if the file size is between 3 MB and 150 MB. To attach a file that's smaller than 3 MB, do a `POST` operation on the **attachments** navigation property of the Outlook item; see how to do this for a message or for an event.  As part of the response, this action returns an upload URL that you can use in subsequent sequential `PUT` queries. Request headers for each `PUT` operation let you specify the exact range of bytes to be uploaded. This allows transfer to be resumed, in case the network connection is dropped during upload.  The following are the steps to attach a file to an Outlook item using an upload session: See attach large files to Outlook messages or events for an example.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/messages/{{$parameter[\"message-id\"]}}/attachments/microsoft.graph.createUploadSession"
						}
					}
				},
				{
					"name": "Users User Messages Message Copy",
					"value": "Users User Messages Message Copy",
					"action": "Invoke action copy",
					"description": "Copy a message to a folder within the user's mailbox.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/messages/{{$parameter[\"message-id\"]}}/microsoft.graph.copy"
						}
					}
				},
				{
					"name": "Users User Messages Message Create Forward",
					"value": "Users User Messages Message Create Forward",
					"action": "Invoke action createForward",
					"description": "Create a draft to forward an existing message, in either JSON or MIME format. When using JSON format, you can:\n- Specify either a comment or the **body** property of the `message` parameter. Specifying both will return an HTTP 400 Bad Request error.\n- Specify either the `toRecipients` parameter or the **toRecipients** property of the `message` parameter. Specifying both or specifying neither will return an HTTP 400 Bad Request error.\n- Update the draft later to add content to the **body** or change other message properties. When using MIME format:\n- Provide the applicable Internet message headers and the MIME content, all encoded in **base64** format in the request body.\n- Add any attachments and S/MIME properties to the MIME content. Send the draft message in a subsequent operation. Alternatively, forward a message in a single operation.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/messages/{{$parameter[\"message-id\"]}}/microsoft.graph.createForward"
						}
					}
				},
				{
					"name": "Users User Messages Message Create Reply",
					"value": "Users User Messages Message Create Reply",
					"action": "Invoke action createReply",
					"description": "Create a draft to reply to the sender of a message in either JSON or MIME format. When using JSON format:\n- Specify either a comment or the **body** property of the `message` parameter. Specifying both will return an HTTP 400 Bad Request error.\n- If **replyTo** is specified in the original message, per Internet Message Format (RFC 2822), you should send the reply to the recipients in **replyTo**, and not the recipients in **from**.\n- You can update the draft later to add reply content to the **body** or change other message properties. When using MIME format:\n- Provide the applicable Internet message headers and the MIME content, all encoded in **base64** format in the request body.\n- Add any attachments and S/MIME properties to the MIME content. Send the draft message in a subsequent operation. Alternatively, reply to a message in a single operation.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/messages/{{$parameter[\"message-id\"]}}/microsoft.graph.createReply"
						}
					}
				},
				{
					"name": "Users User Messages Message Create Reply All",
					"value": "Users User Messages Message Create Reply All",
					"action": "Invoke action createReplyAll",
					"description": "Create a draft to reply to the sender and all recipients of a message in either JSON or MIME format.  When using JSON format:\n- Specify either a comment or the **body** property of the `message` parameter. Specifying both will return an HTTP 400 Bad Request error.\n- If the original message specifies a recipient in the **replyTo** property, per Internet Message Format (RFC 2822), you should send the reply to the recipients in the **replyTo** and **toRecipients** properties, and not the recipients in the **from** and **toRecipients** properties. \n- You can update the draft later to add reply content to the **body** or change other message properties. When using MIME format:\n- Provide the applicable Internet message headers and the MIME content, all encoded in **base64** format in the request body.\n- Add any attachments and S/MIME properties to the MIME content. Send the draft message in a subsequent operation. Alternatively, reply-all to a message in a single action.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/messages/{{$parameter[\"message-id\"]}}/microsoft.graph.createReplyAll"
						}
					}
				},
				{
					"name": "Users User Messages Message Forward",
					"value": "Users User Messages Message Forward",
					"action": "Invoke action forward",
					"description": "Forward a message using either JSON or MIME format. When using JSON format, you can:\n- Specify either a comment or the **body** property of the `message` parameter. Specifying both will return an HTTP 400 Bad Request error.\n- Specify either the `toRecipients` parameter or the **toRecipients** property of the `message` parameter. Specifying both or specifying neither will return an HTTP 400 Bad Request error. When using MIME format:\n- Provide the applicable Internet message headers and the MIME content, all encoded in **base64** format in the request body.\n- Add any attachments and S/MIME properties to the MIME content. This method saves the message in the **Sent Items** folder. Alternatively, create a draft to forward a message, and send it later.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/messages/{{$parameter[\"message-id\"]}}/microsoft.graph.forward"
						}
					}
				},
				{
					"name": "Users User Messages Message Move",
					"value": "Users User Messages Message Move",
					"action": "Invoke action move",
					"description": "Move a message to another folder within the specified user's mailbox. This creates a new copy of the message in the destination folder and removes the original message.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/messages/{{$parameter[\"message-id\"]}}/microsoft.graph.move"
						}
					}
				},
				{
					"name": "Users User Messages Message Reply",
					"value": "Users User Messages Message Reply",
					"action": "Invoke action reply",
					"description": "Reply to the sender of a message using either JSON or MIME format. When using JSON format:\n* Specify either a comment or the **body** property of the `message` parameter. Specifying both will return an HTTP `400 Bad Request` error.\n* If the original message specifies a recipient in the **replyTo** property, per Internet Message Format (RFC 2822), send the reply to the recipients in **replyTo** and not the recipient in the **from** property. When using MIME format:\n- Provide the applicable Internet message headers and the MIME content, all encoded in **base64** format in the request body.\n- Add any attachments and S/MIME properties to the MIME content. This method saves the message in the **Sent Items** folder. Alternatively, create a draft to reply to an existing message and send it later.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/messages/{{$parameter[\"message-id\"]}}/microsoft.graph.reply"
						}
					}
				},
				{
					"name": "Users User Messages Message Reply All",
					"value": "Users User Messages Message Reply All",
					"action": "Invoke action replyAll",
					"description": "Reply to all recipients of a message using either JSON or MIME format. When using JSON format:\n- Specify either a comment or the **body** property of the `message` parameter. Specifying both will return an HTTP 400 Bad Request error.\n- If the original message specifies a recipient in the **replyTo** property, per Internet Message Format (RFC 2822), send the reply to the recipients in **replyTo** and not the recipient in the **from** property. When using MIME format:\n- Provide the applicable Internet message headers and the MIME content, all encoded in **base64** format in the request body.\n- Add any attachments and S/MIME properties to the MIME content. This method saves the message in the **Sent Items** folder. Alternatively, create a draft to reply-all to a message and send it later.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/messages/{{$parameter[\"message-id\"]}}/microsoft.graph.replyAll"
						}
					}
				},
				{
					"name": "Users User Messages Message Send",
					"value": "Users User Messages Message Send",
					"action": "Invoke action send",
					"description": "Send an existing draft message.  The draft message can be a new message draft, reply draft, reply-all draft, or a forward draft. This method saves the message in the **Sent Items** folder. Alternatively, send a new message in a single operation.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/messages/{{$parameter[\"message-id\"]}}/microsoft.graph.send"
						}
					}
				},
				{
					"name": "Users User Assign License",
					"value": "Users User Assign License",
					"action": "Invoke action assignLicense",
					"description": "Invoke action assignLicense",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/microsoft.graph.assignLicense"
						}
					}
				},
				{
					"name": "Users User Change Password",
					"value": "Users User Change Password",
					"action": "Invoke action changePassword",
					"description": "Enable the user to update their password. Any user can update their password without belonging to any administrator role.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/microsoft.graph.changePassword"
						}
					}
				},
				{
					"name": "Users User Check Member Groups",
					"value": "Users User Check Member Groups",
					"action": "Invoke action checkMemberGroups",
					"description": "Check for membership in a specified list of group IDs, and return from that list those groups (identified by IDs) of which the specified user, group, service principal, organizational contact, device, or directory object is a member. This function is transitive. You can check up to a maximum of 20 groups per request. This function supports all groups provisioned in Azure AD. Because Microsoft 365 groups cannot contain other groups, membership in a Microsoft 365 group is always direct.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/microsoft.graph.checkMemberGroups"
						}
					}
				},
				{
					"name": "Users User Check Member Objects",
					"value": "Users User Check Member Objects",
					"action": "Invoke action checkMemberObjects",
					"description": "Invoke action checkMemberObjects",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/microsoft.graph.checkMemberObjects"
						}
					}
				},
				{
					"name": "Users User Export Personal Data",
					"value": "Users User Export Personal Data",
					"action": "Invoke action exportPersonalData",
					"description": "Submit a data policy operation request from a company administrator or an application to export an organizational user's data. This data includes the user's data stored in OneDrive and their activity reports. For more guidance about exporting data while complying with regulations, see Data Subject Requests and the GDPR and CCPA.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/microsoft.graph.exportPersonalData"
						}
					}
				},
				{
					"name": "Users User Find Meeting Times",
					"value": "Users User Find Meeting Times",
					"action": "Invoke action findMeetingTimes",
					"description": "Suggest meeting times and locations based on organizer and attendee availability, and time or location constraints specified as parameters. If **findMeetingTimes** cannot return any meeting suggestions, the response would indicate a reason in the **emptySuggestionsReason** property. \nBased on this value, you can better adjust the parameters and call **findMeetingTimes** again. The algorithm used to suggest meeting times and locations undergoes fine-tuning from time to time. In scenarios like test environments where the input parameters and calendar data remain static, expect that the suggested results may differ over time.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/microsoft.graph.findMeetingTimes"
						}
					}
				},
				{
					"name": "Users User Get Mail Tips",
					"value": "Users User Get Mail Tips",
					"action": "Invoke action getMailTips",
					"description": "Get the MailTips of one or more recipients as available to the signed-in user. Note that by making a `POST` call to the `getMailTips` action, you can request specific types of MailTips to \nbe returned for more than one recipient at one time. The requested MailTips are returned in a mailTips collection.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/microsoft.graph.getMailTips"
						}
					}
				},
				{
					"name": "Users User Get Member Groups",
					"value": "Users User Get Member Groups",
					"action": "Invoke action getMemberGroups",
					"description": "Return all the group IDs for the groups that the specified user, group, service principal, organizational contact, device, or directory object is a member of. This function is transitive.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/microsoft.graph.getMemberGroups"
						}
					}
				},
				{
					"name": "Users User Get Member Objects",
					"value": "Users User Get Member Objects",
					"action": "Invoke action getMemberObjects",
					"description": "Return all IDs for the groups, administrative units, and directory roles that a user, group, service principal, organizational contact, device, or directory object is a member of. This function is transitive. **Note:** Only users and role-enabled groups can be members of directory roles.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/microsoft.graph.getMemberObjects"
						}
					}
				},
				{
					"name": "Users User Remove All Devices From Management",
					"value": "Users User Remove All Devices From Management",
					"action": "Invoke action removeAllDevicesFromManagement",
					"description": "Retire all devices from management for this user",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/microsoft.graph.removeAllDevicesFromManagement"
						}
					}
				},
				{
					"name": "Users User Reprocess License Assignment",
					"value": "Users User Reprocess License Assignment",
					"action": "Invoke action reprocessLicenseAssignment",
					"description": "Reprocess all group-based license assignments for the user. To learn more about group-based licensing, see What is group-based licensing in Azure Active Directory. Also see Identify and resolve license assignment problems for a group in Azure Active Directory for more details.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/microsoft.graph.reprocessLicenseAssignment"
						}
					}
				},
				{
					"name": "Users User Restore",
					"value": "Users User Restore",
					"action": "Invoke action restore",
					"description": "Restore a recently deleted application, group, servicePrincipal, administrative unit, or user object from deleted items. If an item was accidentally deleted, you can fully restore the item. This is not applicable to security groups, which are deleted permanently. A recently deleted item will remain available for up to 30 days. After 30 days, the item is permanently deleted.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/microsoft.graph.restore"
						}
					}
				},
				{
					"name": "Users User Revoke Sign In Sessions",
					"value": "Users User Revoke Sign In Sessions",
					"action": "Invoke action revokeSignInSessions",
					"description": "Invoke action revokeSignInSessions",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/microsoft.graph.revokeSignInSessions"
						}
					}
				},
				{
					"name": "Users User Send Mail",
					"value": "Users User Send Mail",
					"action": "Invoke action sendMail",
					"description": "Send the message specified in the request body using either JSON or MIME format. When using JSON format you can include a file attachment in the same **sendMail** action call. When using MIME format:\n- Provide the applicable Internet message headers and the MIME content, all encoded in **base64** format in the request body.\n- Add any attachments and S/MIME properties to the MIME content. This method saves the message in the **Sent Items** folder. Alternatively, create a draft message to send later. To learn more about the steps involved in the backend before a mail is delivered to recipients, see here.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/microsoft.graph.sendMail"
						}
					}
				},
				{
					"name": "Users User Translate Exchange Ids",
					"value": "Users User Translate Exchange Ids",
					"action": "Invoke action translateExchangeIds",
					"description": "Translate identifiers of Outlook-related resources between formats.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/microsoft.graph.translateExchangeIds"
						}
					}
				},
				{
					"name": "Users User Wipe Managed App Registrations By Device Tag",
					"value": "Users User Wipe Managed App Registrations By Device Tag",
					"action": "Invoke action wipeManagedAppRegistrationsByDeviceTag",
					"description": "Issues a wipe operation on an app registration with specified device tag.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/microsoft.graph.wipeManagedAppRegistrationsByDeviceTag"
						}
					}
				},
				{
					"name": "Users User Onenote Notebooks Get Notebook From Web URL",
					"value": "Users User Onenote Notebooks Get Notebook From Web URL",
					"action": "Invoke action getNotebookFromWebUrl",
					"description": "Retrieve the properties and relationships of a notebook object by using its URL path. The location can be user notebooks on Microsoft 365, group notebooks, or SharePoint site-hosted team notebooks on Microsoft 365.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/onenote/notebooks/microsoft.graph.getNotebookFromWebUrl"
						}
					}
				},
				{
					"name": "Users User Onenote Notebooks Notebook Copy Notebook",
					"value": "Users User Onenote Notebooks Notebook Copy Notebook",
					"action": "Invoke action copyNotebook",
					"description": "For Copy operations, you follow an asynchronous calling pattern:  First call the Copy action, and then poll the operation endpoint for the result.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/onenote/notebooks/{{$parameter[\"notebook-id\"]}}/microsoft.graph.copyNotebook"
						}
					}
				},
				{
					"name": "Users User Onenote Notebooks Notebook Section Groups Section Group Sections Onenote Section Copy To Notebook",
					"value": "Users User Onenote Notebooks Notebook Section Groups Section Group Sections Onenote Section Copy To Notebook",
					"action": "Invoke action copyToNotebook",
					"description": "For Copy operations, you follow an asynchronous calling pattern:  First call the Copy action, and then poll the operation endpoint for the result.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/onenote/notebooks/{{$parameter[\"notebook-id\"]}}/sectionGroups/{{$parameter[\"sectionGroup-id\"]}}/sections/{{$parameter[\"onenoteSection-id\"]}}/microsoft.graph.copyToNotebook"
						}
					}
				},
				{
					"name": "Users User Onenote Notebooks Notebook Section Groups Section Group Sections Onenote Section Copy To Section Group",
					"value": "Users User Onenote Notebooks Notebook Section Groups Section Group Sections Onenote Section Copy To Section Group",
					"action": "Invoke action copyToSectionGroup",
					"description": "For Copy operations, you follow an asynchronous calling pattern:  First call the Copy action, and then poll the operation endpoint for the result.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/onenote/notebooks/{{$parameter[\"notebook-id\"]}}/sectionGroups/{{$parameter[\"sectionGroup-id\"]}}/sections/{{$parameter[\"onenoteSection-id\"]}}/microsoft.graph.copyToSectionGroup"
						}
					}
				},
				{
					"name": "Users User Onenote Notebooks Notebook Section Groups Section Group Sections Onenote Section Pages Onenote Page Copy To Section",
					"value": "Users User Onenote Notebooks Notebook Section Groups Section Group Sections Onenote Section Pages Onenote Page Copy To Section",
					"action": "Invoke action copyToSection",
					"description": "Copy a page to a specific section. For copy operations, you follow an asynchronous calling pattern:  First call the Copy action, and then poll the operation endpoint for the result.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/onenote/notebooks/{{$parameter[\"notebook-id\"]}}/sectionGroups/{{$parameter[\"sectionGroup-id\"]}}/sections/{{$parameter[\"onenoteSection-id\"]}}/pages/{{$parameter[\"onenotePage-id\"]}}/microsoft.graph.copyToSection"
						}
					}
				},
				{
					"name": "Users User Onenote Notebooks Notebook Section Groups Section Group Sections Onenote Section Pages Onenote Page Onenote Patch Content",
					"value": "Users User Onenote Notebooks Notebook Section Groups Section Group Sections Onenote Section Pages Onenote Page Onenote Patch Content",
					"action": "Invoke action onenotePatchContent",
					"description": "Invoke action onenotePatchContent",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/onenote/notebooks/{{$parameter[\"notebook-id\"]}}/sectionGroups/{{$parameter[\"sectionGroup-id\"]}}/sections/{{$parameter[\"onenoteSection-id\"]}}/pages/{{$parameter[\"onenotePage-id\"]}}/microsoft.graph.onenotePatchContent"
						}
					}
				},
				{
					"name": "Users User Onenote Notebooks Notebook Sections Onenote Section Copy To Notebook",
					"value": "Users User Onenote Notebooks Notebook Sections Onenote Section Copy To Notebook",
					"action": "Invoke action copyToNotebook",
					"description": "For Copy operations, you follow an asynchronous calling pattern:  First call the Copy action, and then poll the operation endpoint for the result.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/onenote/notebooks/{{$parameter[\"notebook-id\"]}}/sections/{{$parameter[\"onenoteSection-id\"]}}/microsoft.graph.copyToNotebook"
						}
					}
				},
				{
					"name": "Users User Onenote Notebooks Notebook Sections Onenote Section Copy To Section Group",
					"value": "Users User Onenote Notebooks Notebook Sections Onenote Section Copy To Section Group",
					"action": "Invoke action copyToSectionGroup",
					"description": "For Copy operations, you follow an asynchronous calling pattern:  First call the Copy action, and then poll the operation endpoint for the result.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/onenote/notebooks/{{$parameter[\"notebook-id\"]}}/sections/{{$parameter[\"onenoteSection-id\"]}}/microsoft.graph.copyToSectionGroup"
						}
					}
				},
				{
					"name": "Users User Onenote Notebooks Notebook Sections Onenote Section Pages Onenote Page Copy To Section",
					"value": "Users User Onenote Notebooks Notebook Sections Onenote Section Pages Onenote Page Copy To Section",
					"action": "Invoke action copyToSection",
					"description": "Copy a page to a specific section. For copy operations, you follow an asynchronous calling pattern:  First call the Copy action, and then poll the operation endpoint for the result.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/onenote/notebooks/{{$parameter[\"notebook-id\"]}}/sections/{{$parameter[\"onenoteSection-id\"]}}/pages/{{$parameter[\"onenotePage-id\"]}}/microsoft.graph.copyToSection"
						}
					}
				},
				{
					"name": "Users User Onenote Notebooks Notebook Sections Onenote Section Pages Onenote Page Onenote Patch Content",
					"value": "Users User Onenote Notebooks Notebook Sections Onenote Section Pages Onenote Page Onenote Patch Content",
					"action": "Invoke action onenotePatchContent",
					"description": "Invoke action onenotePatchContent",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/onenote/notebooks/{{$parameter[\"notebook-id\"]}}/sections/{{$parameter[\"onenoteSection-id\"]}}/pages/{{$parameter[\"onenotePage-id\"]}}/microsoft.graph.onenotePatchContent"
						}
					}
				},
				{
					"name": "Users User Onenote Pages Onenote Page Copy To Section",
					"value": "Users User Onenote Pages Onenote Page Copy To Section",
					"action": "Invoke action copyToSection",
					"description": "Copy a page to a specific section. For copy operations, you follow an asynchronous calling pattern:  First call the Copy action, and then poll the operation endpoint for the result.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/onenote/pages/{{$parameter[\"onenotePage-id\"]}}/microsoft.graph.copyToSection"
						}
					}
				},
				{
					"name": "Users User Onenote Pages Onenote Page Onenote Patch Content",
					"value": "Users User Onenote Pages Onenote Page Onenote Patch Content",
					"action": "Invoke action onenotePatchContent",
					"description": "Invoke action onenotePatchContent",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/onenote/pages/{{$parameter[\"onenotePage-id\"]}}/microsoft.graph.onenotePatchContent"
						}
					}
				},
				{
					"name": "Users User Onenote Section Groups Section Group Sections Onenote Section Copy To Notebook",
					"value": "Users User Onenote Section Groups Section Group Sections Onenote Section Copy To Notebook",
					"action": "Invoke action copyToNotebook",
					"description": "For Copy operations, you follow an asynchronous calling pattern:  First call the Copy action, and then poll the operation endpoint for the result.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/onenote/sectionGroups/{{$parameter[\"sectionGroup-id\"]}}/sections/{{$parameter[\"onenoteSection-id\"]}}/microsoft.graph.copyToNotebook"
						}
					}
				},
				{
					"name": "Users User Onenote Section Groups Section Group Sections Onenote Section Copy To Section Group",
					"value": "Users User Onenote Section Groups Section Group Sections Onenote Section Copy To Section Group",
					"action": "Invoke action copyToSectionGroup",
					"description": "For Copy operations, you follow an asynchronous calling pattern:  First call the Copy action, and then poll the operation endpoint for the result.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/onenote/sectionGroups/{{$parameter[\"sectionGroup-id\"]}}/sections/{{$parameter[\"onenoteSection-id\"]}}/microsoft.graph.copyToSectionGroup"
						}
					}
				},
				{
					"name": "Users User Onenote Section Groups Section Group Sections Onenote Section Pages Onenote Page Copy To Section",
					"value": "Users User Onenote Section Groups Section Group Sections Onenote Section Pages Onenote Page Copy To Section",
					"action": "Invoke action copyToSection",
					"description": "Copy a page to a specific section. For copy operations, you follow an asynchronous calling pattern:  First call the Copy action, and then poll the operation endpoint for the result.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/onenote/sectionGroups/{{$parameter[\"sectionGroup-id\"]}}/sections/{{$parameter[\"onenoteSection-id\"]}}/pages/{{$parameter[\"onenotePage-id\"]}}/microsoft.graph.copyToSection"
						}
					}
				},
				{
					"name": "Users User Onenote Section Groups Section Group Sections Onenote Section Pages Onenote Page Onenote Patch Content",
					"value": "Users User Onenote Section Groups Section Group Sections Onenote Section Pages Onenote Page Onenote Patch Content",
					"action": "Invoke action onenotePatchContent",
					"description": "Invoke action onenotePatchContent",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/onenote/sectionGroups/{{$parameter[\"sectionGroup-id\"]}}/sections/{{$parameter[\"onenoteSection-id\"]}}/pages/{{$parameter[\"onenotePage-id\"]}}/microsoft.graph.onenotePatchContent"
						}
					}
				},
				{
					"name": "Users User Onenote Sections Onenote Section Copy To Notebook",
					"value": "Users User Onenote Sections Onenote Section Copy To Notebook",
					"action": "Invoke action copyToNotebook",
					"description": "For Copy operations, you follow an asynchronous calling pattern:  First call the Copy action, and then poll the operation endpoint for the result.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/onenote/sections/{{$parameter[\"onenoteSection-id\"]}}/microsoft.graph.copyToNotebook"
						}
					}
				},
				{
					"name": "Users User Onenote Sections Onenote Section Copy To Section Group",
					"value": "Users User Onenote Sections Onenote Section Copy To Section Group",
					"action": "Invoke action copyToSectionGroup",
					"description": "For Copy operations, you follow an asynchronous calling pattern:  First call the Copy action, and then poll the operation endpoint for the result.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/onenote/sections/{{$parameter[\"onenoteSection-id\"]}}/microsoft.graph.copyToSectionGroup"
						}
					}
				},
				{
					"name": "Users User Onenote Sections Onenote Section Pages Onenote Page Copy To Section",
					"value": "Users User Onenote Sections Onenote Section Pages Onenote Page Copy To Section",
					"action": "Invoke action copyToSection",
					"description": "Copy a page to a specific section. For copy operations, you follow an asynchronous calling pattern:  First call the Copy action, and then poll the operation endpoint for the result.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/onenote/sections/{{$parameter[\"onenoteSection-id\"]}}/pages/{{$parameter[\"onenotePage-id\"]}}/microsoft.graph.copyToSection"
						}
					}
				},
				{
					"name": "Users User Onenote Sections Onenote Section Pages Onenote Page Onenote Patch Content",
					"value": "Users User Onenote Sections Onenote Section Pages Onenote Page Onenote Patch Content",
					"action": "Invoke action onenotePatchContent",
					"description": "Invoke action onenotePatchContent",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/onenote/sections/{{$parameter[\"onenoteSection-id\"]}}/pages/{{$parameter[\"onenotePage-id\"]}}/microsoft.graph.onenotePatchContent"
						}
					}
				},
				{
					"name": "Users User Online Meetings Create Or Get",
					"value": "Users User Online Meetings Create Or Get",
					"action": "Invoke action createOrGet",
					"description": "Create an onlineMeeting object with a custom specified external ID. If the external ID already exists, this API will return the onlineMeeting object with that external ID. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/onlineMeetings/microsoft.graph.createOrGet"
						}
					}
				},
				{
					"name": "Users User Presence Clear Presence",
					"value": "Users User Presence Clear Presence",
					"action": "Invoke action clearPresence",
					"description": "Clear the application's presence session for a user. If it is the user's only presence session, the user's presence will change to `Offline/Offline`. For details about presences sessions, see presence: setPresence.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/presence/microsoft.graph.clearPresence"
						}
					}
				},
				{
					"name": "Users User Presence Clear User Preferred Presence",
					"value": "Users User Presence Clear User Preferred Presence",
					"action": "Invoke action clearUserPreferredPresence",
					"description": "Clear the preferred availability and activity status for a user.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/presence/microsoft.graph.clearUserPreferredPresence"
						}
					}
				},
				{
					"name": "Users User Presence Set Presence",
					"value": "Users User Presence Set Presence",
					"action": "Invoke action setPresence",
					"description": "Set the state of a user's presence session as an application.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/presence/microsoft.graph.setPresence"
						}
					}
				},
				{
					"name": "Users User Presence Set User Preferred Presence",
					"value": "Users User Presence Set User Preferred Presence",
					"action": "Invoke action setUserPreferredPresence",
					"description": "Set the preferred availability and activity status for a user. If the preferred presence of a user is set, the user's presence shows as the preferred status. Preferred presence takes effect only when at least one presence session exists for the user. Otherwise, the user's presence shows as `Offline`. A presence session is created as a result of a successful setPresence operation, or if the user is signed in on a Microsoft Teams client. For more details, see presence sessions and time-out and expiration.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/presence/microsoft.graph.setUserPreferredPresence"
						}
					}
				},
				{
					"name": "Users User Teamwork Send Activity Notification",
					"value": "Users User Teamwork Send Activity Notification",
					"action": "Invoke action sendActivityNotification",
					"description": "Send an activity feed notification to a user. For more details about sending notifications and the requirements for doing so, see sending Teams activity notifications.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/teamwork/microsoft.graph.sendActivityNotification"
						}
					}
				},
				{
					"name": "Users User Todo Lists Todo Task List Tasks Todo Task Attachments Create Upload Session",
					"value": "Users User Todo Lists Todo Task List Tasks Todo Task Attachments Create Upload Session",
					"action": "Invoke action createUploadSession",
					"description": "Create an upload session to iteratively upload ranges of a file as an attachment to a todoTask. As part of the response, this action returns an upload URL that you can use in subsequent sequential `PUT` queries. The request headers for each `PUT` operation let you specify the exact range of bytes to be uploaded. This allows the transfer to be resumed, in case the network connection is dropped during the upload. The following are the steps to attach a file to a Microsoft To Do task using an upload session: For an example that describes the end-to-end attachment process, see attach files to a To Do task.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"user-id\"]}}/todo/lists/{{$parameter[\"todoTaskList-id\"]}}/tasks/{{$parameter[\"todoTask-id\"]}}/attachments/microsoft.graph.createUploadSession"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /users/microsoft.graph.getAvailableExtensionProperties",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users Get Available Extension Properties"
					]
				}
			}
		},
		{
			"displayName": "Is Synced From On Premises",
			"name": "isSyncedFromOnPremises",
			"type": "boolean",
			"default": false,
			"routing": {
				"send": {
					"property": "isSyncedFromOnPremises",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users Get Available Extension Properties"
					]
				}
			}
		},
		{
			"displayName": "POST /users/microsoft.graph.getByIds",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users Get By Ids"
					]
				}
			}
		},
		{
			"displayName": "Ids",
			"name": "ids",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "ids",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users Get By Ids"
					]
				}
			}
		},
		{
			"displayName": "Types",
			"name": "types",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "types",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users Get By Ids"
					]
				}
			}
		},
		{
			"displayName": "POST /users/microsoft.graph.validateProperties",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users Validate Properties"
					]
				}
			}
		},
		{
			"displayName": "Display Name",
			"name": "displayName",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "displayName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users Validate Properties"
					]
				}
			}
		},
		{
			"displayName": "Entity Type",
			"name": "entityType",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "entityType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users Validate Properties"
					]
				}
			}
		},
		{
			"displayName": "Mail Nickname",
			"name": "mailNickname",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "mailNickname",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users Validate Properties"
					]
				}
			}
		},
		{
			"displayName": "On Behalf Of User ID",
			"name": "onBehalfOfUserId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "onBehalfOfUserId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users Validate Properties"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/authentication/methods/{authenticationMethod-id}/microsoft.graph.resetPassword",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Authentication Methods Authentication Method Reset Password"
					]
				}
			}
		},
		{
			"displayName": "New Password",
			"name": "newPassword",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "newPassword",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Authentication Methods Authentication Method Reset Password"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/authentication/phoneMethods/{phoneAuthenticationMethod-id}/microsoft.graph.disableSmsSignIn",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Authentication Phone Methods Phone Authentication Method Disable Sms Sign In"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/authentication/phoneMethods/{phoneAuthenticationMethod-id}/microsoft.graph.enableSmsSignIn",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Authentication Phone Methods Phone Authentication Method Enable Sms Sign In"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendar/calendarView/{event-id}/attachments/microsoft.graph.createUploadSession",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Calendar View Event Attachments Create Upload Session"
					]
				}
			}
		},
		{
			"displayName": "Attachment Item",
			"name": "AttachmentItem",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "AttachmentItem",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Calendar View Event Attachments Create Upload Session"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendar/calendarView/{event-id}/instances/{event-id1}/attachments/microsoft.graph.createUploadSession",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Calendar View Event Instances Event Attachments Create Upload Session"
					]
				}
			}
		},
		{
			"displayName": "Attachment Item",
			"name": "AttachmentItem",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "AttachmentItem",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Calendar View Event Instances Event Attachments Create Upload Session"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendar/calendarView/{event-id}/instances/{event-id1}/microsoft.graph.accept",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Calendar View Event Instances Event Accept"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "Comment",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "Comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Calendar View Event Instances Event Accept"
					]
				}
			}
		},
		{
			"displayName": "Send Response",
			"name": "SendResponse",
			"type": "boolean",
			"default": false,
			"routing": {
				"send": {
					"property": "SendResponse",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Calendar View Event Instances Event Accept"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendar/calendarView/{event-id}/instances/{event-id1}/microsoft.graph.cancel",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Calendar View Event Instances Event Cancel"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "Comment",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "Comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Calendar View Event Instances Event Cancel"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendar/calendarView/{event-id}/instances/{event-id1}/microsoft.graph.decline",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Calendar View Event Instances Event Decline"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "Comment",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "Comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Calendar View Event Instances Event Decline"
					]
				}
			}
		},
		{
			"displayName": "Proposed New Time",
			"name": "ProposedNewTime",
			"type": "json",
			"default": "{\n  \"end\": {},\n  \"start\": {}\n}",
			"routing": {
				"send": {
					"property": "ProposedNewTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Calendar View Event Instances Event Decline"
					]
				}
			}
		},
		{
			"displayName": "Send Response",
			"name": "SendResponse",
			"type": "boolean",
			"default": false,
			"routing": {
				"send": {
					"property": "SendResponse",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Calendar View Event Instances Event Decline"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendar/calendarView/{event-id}/instances/{event-id1}/microsoft.graph.dismissReminder",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Calendar View Event Instances Event Dismiss Reminder"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendar/calendarView/{event-id}/instances/{event-id1}/microsoft.graph.forward",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Calendar View Event Instances Event Forward"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "Comment",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "Comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Calendar View Event Instances Event Forward"
					]
				}
			}
		},
		{
			"displayName": "To Recipients",
			"name": "ToRecipients",
			"type": "json",
			"default": "[\n  {\n    \"emailAddress\": {}\n  }\n]",
			"routing": {
				"send": {
					"property": "ToRecipients",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Calendar View Event Instances Event Forward"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendar/calendarView/{event-id}/instances/{event-id1}/microsoft.graph.snoozeReminder",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Calendar View Event Instances Event Snooze Reminder"
					]
				}
			}
		},
		{
			"displayName": "New Reminder Time",
			"name": "NewReminderTime",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "NewReminderTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Calendar View Event Instances Event Snooze Reminder"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendar/calendarView/{event-id}/instances/{event-id1}/microsoft.graph.tentativelyAccept",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Calendar View Event Instances Event Tentatively Accept"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "Comment",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "Comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Calendar View Event Instances Event Tentatively Accept"
					]
				}
			}
		},
		{
			"displayName": "Proposed New Time",
			"name": "ProposedNewTime",
			"type": "json",
			"default": "{\n  \"end\": {},\n  \"start\": {}\n}",
			"routing": {
				"send": {
					"property": "ProposedNewTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Calendar View Event Instances Event Tentatively Accept"
					]
				}
			}
		},
		{
			"displayName": "Send Response",
			"name": "SendResponse",
			"type": "boolean",
			"default": false,
			"routing": {
				"send": {
					"property": "SendResponse",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Calendar View Event Instances Event Tentatively Accept"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendar/calendarView/{event-id}/microsoft.graph.accept",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Calendar View Event Accept"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "Comment",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "Comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Calendar View Event Accept"
					]
				}
			}
		},
		{
			"displayName": "Send Response",
			"name": "SendResponse",
			"type": "boolean",
			"default": false,
			"routing": {
				"send": {
					"property": "SendResponse",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Calendar View Event Accept"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendar/calendarView/{event-id}/microsoft.graph.cancel",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Calendar View Event Cancel"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "Comment",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "Comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Calendar View Event Cancel"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendar/calendarView/{event-id}/microsoft.graph.decline",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Calendar View Event Decline"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "Comment",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "Comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Calendar View Event Decline"
					]
				}
			}
		},
		{
			"displayName": "Proposed New Time",
			"name": "ProposedNewTime",
			"type": "json",
			"default": "{\n  \"end\": {},\n  \"start\": {}\n}",
			"routing": {
				"send": {
					"property": "ProposedNewTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Calendar View Event Decline"
					]
				}
			}
		},
		{
			"displayName": "Send Response",
			"name": "SendResponse",
			"type": "boolean",
			"default": false,
			"routing": {
				"send": {
					"property": "SendResponse",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Calendar View Event Decline"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendar/calendarView/{event-id}/microsoft.graph.dismissReminder",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Calendar View Event Dismiss Reminder"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendar/calendarView/{event-id}/microsoft.graph.forward",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Calendar View Event Forward"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "Comment",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "Comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Calendar View Event Forward"
					]
				}
			}
		},
		{
			"displayName": "To Recipients",
			"name": "ToRecipients",
			"type": "json",
			"default": "[\n  {\n    \"emailAddress\": {}\n  }\n]",
			"routing": {
				"send": {
					"property": "ToRecipients",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Calendar View Event Forward"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendar/calendarView/{event-id}/microsoft.graph.snoozeReminder",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Calendar View Event Snooze Reminder"
					]
				}
			}
		},
		{
			"displayName": "New Reminder Time",
			"name": "NewReminderTime",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "NewReminderTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Calendar View Event Snooze Reminder"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendar/calendarView/{event-id}/microsoft.graph.tentativelyAccept",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Calendar View Event Tentatively Accept"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "Comment",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "Comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Calendar View Event Tentatively Accept"
					]
				}
			}
		},
		{
			"displayName": "Proposed New Time",
			"name": "ProposedNewTime",
			"type": "json",
			"default": "{\n  \"end\": {},\n  \"start\": {}\n}",
			"routing": {
				"send": {
					"property": "ProposedNewTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Calendar View Event Tentatively Accept"
					]
				}
			}
		},
		{
			"displayName": "Send Response",
			"name": "SendResponse",
			"type": "boolean",
			"default": false,
			"routing": {
				"send": {
					"property": "SendResponse",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Calendar View Event Tentatively Accept"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendar/events/{event-id}/attachments/microsoft.graph.createUploadSession",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Events Event Attachments Create Upload Session"
					]
				}
			}
		},
		{
			"displayName": "Attachment Item",
			"name": "AttachmentItem",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "AttachmentItem",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Events Event Attachments Create Upload Session"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendar/events/{event-id}/instances/{event-id1}/attachments/microsoft.graph.createUploadSession",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Events Event Instances Event Attachments Create Upload Session"
					]
				}
			}
		},
		{
			"displayName": "Attachment Item",
			"name": "AttachmentItem",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "AttachmentItem",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Events Event Instances Event Attachments Create Upload Session"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendar/events/{event-id}/instances/{event-id1}/microsoft.graph.accept",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Events Event Instances Event Accept"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "Comment",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "Comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Events Event Instances Event Accept"
					]
				}
			}
		},
		{
			"displayName": "Send Response",
			"name": "SendResponse",
			"type": "boolean",
			"default": false,
			"routing": {
				"send": {
					"property": "SendResponse",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Events Event Instances Event Accept"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendar/events/{event-id}/instances/{event-id1}/microsoft.graph.cancel",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Events Event Instances Event Cancel"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "Comment",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "Comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Events Event Instances Event Cancel"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendar/events/{event-id}/instances/{event-id1}/microsoft.graph.decline",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Events Event Instances Event Decline"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "Comment",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "Comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Events Event Instances Event Decline"
					]
				}
			}
		},
		{
			"displayName": "Proposed New Time",
			"name": "ProposedNewTime",
			"type": "json",
			"default": "{\n  \"end\": {},\n  \"start\": {}\n}",
			"routing": {
				"send": {
					"property": "ProposedNewTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Events Event Instances Event Decline"
					]
				}
			}
		},
		{
			"displayName": "Send Response",
			"name": "SendResponse",
			"type": "boolean",
			"default": false,
			"routing": {
				"send": {
					"property": "SendResponse",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Events Event Instances Event Decline"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendar/events/{event-id}/instances/{event-id1}/microsoft.graph.dismissReminder",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Events Event Instances Event Dismiss Reminder"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendar/events/{event-id}/instances/{event-id1}/microsoft.graph.forward",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Events Event Instances Event Forward"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "Comment",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "Comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Events Event Instances Event Forward"
					]
				}
			}
		},
		{
			"displayName": "To Recipients",
			"name": "ToRecipients",
			"type": "json",
			"default": "[\n  {\n    \"emailAddress\": {}\n  }\n]",
			"routing": {
				"send": {
					"property": "ToRecipients",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Events Event Instances Event Forward"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendar/events/{event-id}/instances/{event-id1}/microsoft.graph.snoozeReminder",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Events Event Instances Event Snooze Reminder"
					]
				}
			}
		},
		{
			"displayName": "New Reminder Time",
			"name": "NewReminderTime",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "NewReminderTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Events Event Instances Event Snooze Reminder"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendar/events/{event-id}/instances/{event-id1}/microsoft.graph.tentativelyAccept",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Events Event Instances Event Tentatively Accept"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "Comment",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "Comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Events Event Instances Event Tentatively Accept"
					]
				}
			}
		},
		{
			"displayName": "Proposed New Time",
			"name": "ProposedNewTime",
			"type": "json",
			"default": "{\n  \"end\": {},\n  \"start\": {}\n}",
			"routing": {
				"send": {
					"property": "ProposedNewTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Events Event Instances Event Tentatively Accept"
					]
				}
			}
		},
		{
			"displayName": "Send Response",
			"name": "SendResponse",
			"type": "boolean",
			"default": false,
			"routing": {
				"send": {
					"property": "SendResponse",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Events Event Instances Event Tentatively Accept"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendar/events/{event-id}/microsoft.graph.accept",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Events Event Accept"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "Comment",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "Comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Events Event Accept"
					]
				}
			}
		},
		{
			"displayName": "Send Response",
			"name": "SendResponse",
			"type": "boolean",
			"default": false,
			"routing": {
				"send": {
					"property": "SendResponse",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Events Event Accept"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendar/events/{event-id}/microsoft.graph.cancel",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Events Event Cancel"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "Comment",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "Comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Events Event Cancel"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendar/events/{event-id}/microsoft.graph.decline",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Events Event Decline"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "Comment",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "Comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Events Event Decline"
					]
				}
			}
		},
		{
			"displayName": "Proposed New Time",
			"name": "ProposedNewTime",
			"type": "json",
			"default": "{\n  \"end\": {},\n  \"start\": {}\n}",
			"routing": {
				"send": {
					"property": "ProposedNewTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Events Event Decline"
					]
				}
			}
		},
		{
			"displayName": "Send Response",
			"name": "SendResponse",
			"type": "boolean",
			"default": false,
			"routing": {
				"send": {
					"property": "SendResponse",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Events Event Decline"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendar/events/{event-id}/microsoft.graph.dismissReminder",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Events Event Dismiss Reminder"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendar/events/{event-id}/microsoft.graph.forward",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Events Event Forward"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "Comment",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "Comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Events Event Forward"
					]
				}
			}
		},
		{
			"displayName": "To Recipients",
			"name": "ToRecipients",
			"type": "json",
			"default": "[\n  {\n    \"emailAddress\": {}\n  }\n]",
			"routing": {
				"send": {
					"property": "ToRecipients",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Events Event Forward"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendar/events/{event-id}/microsoft.graph.snoozeReminder",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Events Event Snooze Reminder"
					]
				}
			}
		},
		{
			"displayName": "New Reminder Time",
			"name": "NewReminderTime",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "NewReminderTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Events Event Snooze Reminder"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendar/events/{event-id}/microsoft.graph.tentativelyAccept",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Events Event Tentatively Accept"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "Comment",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "Comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Events Event Tentatively Accept"
					]
				}
			}
		},
		{
			"displayName": "Proposed New Time",
			"name": "ProposedNewTime",
			"type": "json",
			"default": "{\n  \"end\": {},\n  \"start\": {}\n}",
			"routing": {
				"send": {
					"property": "ProposedNewTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Events Event Tentatively Accept"
					]
				}
			}
		},
		{
			"displayName": "Send Response",
			"name": "SendResponse",
			"type": "boolean",
			"default": false,
			"routing": {
				"send": {
					"property": "SendResponse",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Events Event Tentatively Accept"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendar/microsoft.graph.getSchedule",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Get Schedule"
					]
				}
			}
		},
		{
			"displayName": "Availability View Interval",
			"name": "AvailabilityViewInterval",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "AvailabilityViewInterval",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Get Schedule"
					]
				}
			}
		},
		{
			"displayName": "End Time",
			"name": "EndTime",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "EndTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Get Schedule"
					]
				}
			}
		},
		{
			"displayName": "Schedules",
			"name": "Schedules",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "Schedules",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Get Schedule"
					]
				}
			}
		},
		{
			"displayName": "Start Time",
			"name": "StartTime",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "StartTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Get Schedule"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendarGroups/{calendarGroup-id}/calendars/{calendar-id}/calendarView/{event-id}/attachments/microsoft.graph.createUploadSession",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Groups Calendar Group Calendars Calendar Calendar View Event Attachments Create Upload Session"
					]
				}
			}
		},
		{
			"displayName": "Attachment Item",
			"name": "AttachmentItem",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "AttachmentItem",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Groups Calendar Group Calendars Calendar Calendar View Event Attachments Create Upload Session"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendarGroups/{calendarGroup-id}/calendars/{calendar-id}/calendarView/{event-id}/instances/{event-id1}/attachments/microsoft.graph.createUploadSession",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Groups Calendar Group Calendars Calendar Calendar View Event Instances Event Attachments Create Upload Session"
					]
				}
			}
		},
		{
			"displayName": "Attachment Item",
			"name": "AttachmentItem",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "AttachmentItem",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Groups Calendar Group Calendars Calendar Calendar View Event Instances Event Attachments Create Upload Session"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendarGroups/{calendarGroup-id}/calendars/{calendar-id}/calendarView/{event-id}/instances/{event-id1}/microsoft.graph.accept",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Groups Calendar Group Calendars Calendar Calendar View Event Instances Event Accept"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "Comment",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "Comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Groups Calendar Group Calendars Calendar Calendar View Event Instances Event Accept"
					]
				}
			}
		},
		{
			"displayName": "Send Response",
			"name": "SendResponse",
			"type": "boolean",
			"default": false,
			"routing": {
				"send": {
					"property": "SendResponse",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Groups Calendar Group Calendars Calendar Calendar View Event Instances Event Accept"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendarGroups/{calendarGroup-id}/calendars/{calendar-id}/calendarView/{event-id}/instances/{event-id1}/microsoft.graph.cancel",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Groups Calendar Group Calendars Calendar Calendar View Event Instances Event Cancel"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "Comment",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "Comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Groups Calendar Group Calendars Calendar Calendar View Event Instances Event Cancel"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendarGroups/{calendarGroup-id}/calendars/{calendar-id}/calendarView/{event-id}/instances/{event-id1}/microsoft.graph.decline",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Groups Calendar Group Calendars Calendar Calendar View Event Instances Event Decline"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "Comment",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "Comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Groups Calendar Group Calendars Calendar Calendar View Event Instances Event Decline"
					]
				}
			}
		},
		{
			"displayName": "Proposed New Time",
			"name": "ProposedNewTime",
			"type": "json",
			"default": "{\n  \"end\": {},\n  \"start\": {}\n}",
			"routing": {
				"send": {
					"property": "ProposedNewTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Groups Calendar Group Calendars Calendar Calendar View Event Instances Event Decline"
					]
				}
			}
		},
		{
			"displayName": "Send Response",
			"name": "SendResponse",
			"type": "boolean",
			"default": false,
			"routing": {
				"send": {
					"property": "SendResponse",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Groups Calendar Group Calendars Calendar Calendar View Event Instances Event Decline"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendarGroups/{calendarGroup-id}/calendars/{calendar-id}/calendarView/{event-id}/instances/{event-id1}/microsoft.graph.dismissReminder",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Groups Calendar Group Calendars Calendar Calendar View Event Instances Event Dismiss Reminder"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendarGroups/{calendarGroup-id}/calendars/{calendar-id}/calendarView/{event-id}/instances/{event-id1}/microsoft.graph.forward",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Groups Calendar Group Calendars Calendar Calendar View Event Instances Event Forward"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "Comment",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "Comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Groups Calendar Group Calendars Calendar Calendar View Event Instances Event Forward"
					]
				}
			}
		},
		{
			"displayName": "To Recipients",
			"name": "ToRecipients",
			"type": "json",
			"default": "[\n  {\n    \"emailAddress\": {}\n  }\n]",
			"routing": {
				"send": {
					"property": "ToRecipients",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Groups Calendar Group Calendars Calendar Calendar View Event Instances Event Forward"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendarGroups/{calendarGroup-id}/calendars/{calendar-id}/calendarView/{event-id}/instances/{event-id1}/microsoft.graph.snoozeReminder",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Groups Calendar Group Calendars Calendar Calendar View Event Instances Event Snooze Reminder"
					]
				}
			}
		},
		{
			"displayName": "New Reminder Time",
			"name": "NewReminderTime",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "NewReminderTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Groups Calendar Group Calendars Calendar Calendar View Event Instances Event Snooze Reminder"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendarGroups/{calendarGroup-id}/calendars/{calendar-id}/calendarView/{event-id}/instances/{event-id1}/microsoft.graph.tentativelyAccept",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Groups Calendar Group Calendars Calendar Calendar View Event Instances Event Tentatively Accept"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "Comment",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "Comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Groups Calendar Group Calendars Calendar Calendar View Event Instances Event Tentatively Accept"
					]
				}
			}
		},
		{
			"displayName": "Proposed New Time",
			"name": "ProposedNewTime",
			"type": "json",
			"default": "{\n  \"end\": {},\n  \"start\": {}\n}",
			"routing": {
				"send": {
					"property": "ProposedNewTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Groups Calendar Group Calendars Calendar Calendar View Event Instances Event Tentatively Accept"
					]
				}
			}
		},
		{
			"displayName": "Send Response",
			"name": "SendResponse",
			"type": "boolean",
			"default": false,
			"routing": {
				"send": {
					"property": "SendResponse",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Groups Calendar Group Calendars Calendar Calendar View Event Instances Event Tentatively Accept"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendarGroups/{calendarGroup-id}/calendars/{calendar-id}/calendarView/{event-id}/microsoft.graph.accept",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Groups Calendar Group Calendars Calendar Calendar View Event Accept"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "Comment",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "Comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Groups Calendar Group Calendars Calendar Calendar View Event Accept"
					]
				}
			}
		},
		{
			"displayName": "Send Response",
			"name": "SendResponse",
			"type": "boolean",
			"default": false,
			"routing": {
				"send": {
					"property": "SendResponse",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Groups Calendar Group Calendars Calendar Calendar View Event Accept"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendarGroups/{calendarGroup-id}/calendars/{calendar-id}/calendarView/{event-id}/microsoft.graph.cancel",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Groups Calendar Group Calendars Calendar Calendar View Event Cancel"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "Comment",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "Comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Groups Calendar Group Calendars Calendar Calendar View Event Cancel"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendarGroups/{calendarGroup-id}/calendars/{calendar-id}/calendarView/{event-id}/microsoft.graph.decline",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Groups Calendar Group Calendars Calendar Calendar View Event Decline"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "Comment",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "Comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Groups Calendar Group Calendars Calendar Calendar View Event Decline"
					]
				}
			}
		},
		{
			"displayName": "Proposed New Time",
			"name": "ProposedNewTime",
			"type": "json",
			"default": "{\n  \"end\": {},\n  \"start\": {}\n}",
			"routing": {
				"send": {
					"property": "ProposedNewTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Groups Calendar Group Calendars Calendar Calendar View Event Decline"
					]
				}
			}
		},
		{
			"displayName": "Send Response",
			"name": "SendResponse",
			"type": "boolean",
			"default": false,
			"routing": {
				"send": {
					"property": "SendResponse",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Groups Calendar Group Calendars Calendar Calendar View Event Decline"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendarGroups/{calendarGroup-id}/calendars/{calendar-id}/calendarView/{event-id}/microsoft.graph.dismissReminder",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Groups Calendar Group Calendars Calendar Calendar View Event Dismiss Reminder"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendarGroups/{calendarGroup-id}/calendars/{calendar-id}/calendarView/{event-id}/microsoft.graph.forward",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Groups Calendar Group Calendars Calendar Calendar View Event Forward"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "Comment",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "Comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Groups Calendar Group Calendars Calendar Calendar View Event Forward"
					]
				}
			}
		},
		{
			"displayName": "To Recipients",
			"name": "ToRecipients",
			"type": "json",
			"default": "[\n  {\n    \"emailAddress\": {}\n  }\n]",
			"routing": {
				"send": {
					"property": "ToRecipients",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Groups Calendar Group Calendars Calendar Calendar View Event Forward"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendarGroups/{calendarGroup-id}/calendars/{calendar-id}/calendarView/{event-id}/microsoft.graph.snoozeReminder",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Groups Calendar Group Calendars Calendar Calendar View Event Snooze Reminder"
					]
				}
			}
		},
		{
			"displayName": "New Reminder Time",
			"name": "NewReminderTime",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "NewReminderTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Groups Calendar Group Calendars Calendar Calendar View Event Snooze Reminder"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendarGroups/{calendarGroup-id}/calendars/{calendar-id}/calendarView/{event-id}/microsoft.graph.tentativelyAccept",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Groups Calendar Group Calendars Calendar Calendar View Event Tentatively Accept"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "Comment",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "Comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Groups Calendar Group Calendars Calendar Calendar View Event Tentatively Accept"
					]
				}
			}
		},
		{
			"displayName": "Proposed New Time",
			"name": "ProposedNewTime",
			"type": "json",
			"default": "{\n  \"end\": {},\n  \"start\": {}\n}",
			"routing": {
				"send": {
					"property": "ProposedNewTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Groups Calendar Group Calendars Calendar Calendar View Event Tentatively Accept"
					]
				}
			}
		},
		{
			"displayName": "Send Response",
			"name": "SendResponse",
			"type": "boolean",
			"default": false,
			"routing": {
				"send": {
					"property": "SendResponse",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Groups Calendar Group Calendars Calendar Calendar View Event Tentatively Accept"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendarGroups/{calendarGroup-id}/calendars/{calendar-id}/events/{event-id}/attachments/microsoft.graph.createUploadSession",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Groups Calendar Group Calendars Calendar Events Event Attachments Create Upload Session"
					]
				}
			}
		},
		{
			"displayName": "Attachment Item",
			"name": "AttachmentItem",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "AttachmentItem",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Groups Calendar Group Calendars Calendar Events Event Attachments Create Upload Session"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendarGroups/{calendarGroup-id}/calendars/{calendar-id}/events/{event-id}/instances/{event-id1}/attachments/microsoft.graph.createUploadSession",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Groups Calendar Group Calendars Calendar Events Event Instances Event Attachments Create Upload Session"
					]
				}
			}
		},
		{
			"displayName": "Attachment Item",
			"name": "AttachmentItem",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "AttachmentItem",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Groups Calendar Group Calendars Calendar Events Event Instances Event Attachments Create Upload Session"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendarGroups/{calendarGroup-id}/calendars/{calendar-id}/events/{event-id}/instances/{event-id1}/microsoft.graph.accept",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Groups Calendar Group Calendars Calendar Events Event Instances Event Accept"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "Comment",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "Comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Groups Calendar Group Calendars Calendar Events Event Instances Event Accept"
					]
				}
			}
		},
		{
			"displayName": "Send Response",
			"name": "SendResponse",
			"type": "boolean",
			"default": false,
			"routing": {
				"send": {
					"property": "SendResponse",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Groups Calendar Group Calendars Calendar Events Event Instances Event Accept"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendarGroups/{calendarGroup-id}/calendars/{calendar-id}/events/{event-id}/instances/{event-id1}/microsoft.graph.cancel",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Groups Calendar Group Calendars Calendar Events Event Instances Event Cancel"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "Comment",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "Comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Groups Calendar Group Calendars Calendar Events Event Instances Event Cancel"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendarGroups/{calendarGroup-id}/calendars/{calendar-id}/events/{event-id}/instances/{event-id1}/microsoft.graph.decline",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Groups Calendar Group Calendars Calendar Events Event Instances Event Decline"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "Comment",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "Comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Groups Calendar Group Calendars Calendar Events Event Instances Event Decline"
					]
				}
			}
		},
		{
			"displayName": "Proposed New Time",
			"name": "ProposedNewTime",
			"type": "json",
			"default": "{\n  \"end\": {},\n  \"start\": {}\n}",
			"routing": {
				"send": {
					"property": "ProposedNewTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Groups Calendar Group Calendars Calendar Events Event Instances Event Decline"
					]
				}
			}
		},
		{
			"displayName": "Send Response",
			"name": "SendResponse",
			"type": "boolean",
			"default": false,
			"routing": {
				"send": {
					"property": "SendResponse",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Groups Calendar Group Calendars Calendar Events Event Instances Event Decline"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendarGroups/{calendarGroup-id}/calendars/{calendar-id}/events/{event-id}/instances/{event-id1}/microsoft.graph.dismissReminder",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Groups Calendar Group Calendars Calendar Events Event Instances Event Dismiss Reminder"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendarGroups/{calendarGroup-id}/calendars/{calendar-id}/events/{event-id}/instances/{event-id1}/microsoft.graph.forward",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Groups Calendar Group Calendars Calendar Events Event Instances Event Forward"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "Comment",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "Comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Groups Calendar Group Calendars Calendar Events Event Instances Event Forward"
					]
				}
			}
		},
		{
			"displayName": "To Recipients",
			"name": "ToRecipients",
			"type": "json",
			"default": "[\n  {\n    \"emailAddress\": {}\n  }\n]",
			"routing": {
				"send": {
					"property": "ToRecipients",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Groups Calendar Group Calendars Calendar Events Event Instances Event Forward"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendarGroups/{calendarGroup-id}/calendars/{calendar-id}/events/{event-id}/instances/{event-id1}/microsoft.graph.snoozeReminder",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Groups Calendar Group Calendars Calendar Events Event Instances Event Snooze Reminder"
					]
				}
			}
		},
		{
			"displayName": "New Reminder Time",
			"name": "NewReminderTime",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "NewReminderTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Groups Calendar Group Calendars Calendar Events Event Instances Event Snooze Reminder"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendarGroups/{calendarGroup-id}/calendars/{calendar-id}/events/{event-id}/instances/{event-id1}/microsoft.graph.tentativelyAccept",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Groups Calendar Group Calendars Calendar Events Event Instances Event Tentatively Accept"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "Comment",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "Comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Groups Calendar Group Calendars Calendar Events Event Instances Event Tentatively Accept"
					]
				}
			}
		},
		{
			"displayName": "Proposed New Time",
			"name": "ProposedNewTime",
			"type": "json",
			"default": "{\n  \"end\": {},\n  \"start\": {}\n}",
			"routing": {
				"send": {
					"property": "ProposedNewTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Groups Calendar Group Calendars Calendar Events Event Instances Event Tentatively Accept"
					]
				}
			}
		},
		{
			"displayName": "Send Response",
			"name": "SendResponse",
			"type": "boolean",
			"default": false,
			"routing": {
				"send": {
					"property": "SendResponse",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Groups Calendar Group Calendars Calendar Events Event Instances Event Tentatively Accept"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendarGroups/{calendarGroup-id}/calendars/{calendar-id}/events/{event-id}/microsoft.graph.accept",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Groups Calendar Group Calendars Calendar Events Event Accept"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "Comment",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "Comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Groups Calendar Group Calendars Calendar Events Event Accept"
					]
				}
			}
		},
		{
			"displayName": "Send Response",
			"name": "SendResponse",
			"type": "boolean",
			"default": false,
			"routing": {
				"send": {
					"property": "SendResponse",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Groups Calendar Group Calendars Calendar Events Event Accept"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendarGroups/{calendarGroup-id}/calendars/{calendar-id}/events/{event-id}/microsoft.graph.cancel",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Groups Calendar Group Calendars Calendar Events Event Cancel"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "Comment",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "Comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Groups Calendar Group Calendars Calendar Events Event Cancel"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendarGroups/{calendarGroup-id}/calendars/{calendar-id}/events/{event-id}/microsoft.graph.decline",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Groups Calendar Group Calendars Calendar Events Event Decline"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "Comment",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "Comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Groups Calendar Group Calendars Calendar Events Event Decline"
					]
				}
			}
		},
		{
			"displayName": "Proposed New Time",
			"name": "ProposedNewTime",
			"type": "json",
			"default": "{\n  \"end\": {},\n  \"start\": {}\n}",
			"routing": {
				"send": {
					"property": "ProposedNewTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Groups Calendar Group Calendars Calendar Events Event Decline"
					]
				}
			}
		},
		{
			"displayName": "Send Response",
			"name": "SendResponse",
			"type": "boolean",
			"default": false,
			"routing": {
				"send": {
					"property": "SendResponse",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Groups Calendar Group Calendars Calendar Events Event Decline"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendarGroups/{calendarGroup-id}/calendars/{calendar-id}/events/{event-id}/microsoft.graph.dismissReminder",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Groups Calendar Group Calendars Calendar Events Event Dismiss Reminder"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendarGroups/{calendarGroup-id}/calendars/{calendar-id}/events/{event-id}/microsoft.graph.forward",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Groups Calendar Group Calendars Calendar Events Event Forward"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "Comment",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "Comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Groups Calendar Group Calendars Calendar Events Event Forward"
					]
				}
			}
		},
		{
			"displayName": "To Recipients",
			"name": "ToRecipients",
			"type": "json",
			"default": "[\n  {\n    \"emailAddress\": {}\n  }\n]",
			"routing": {
				"send": {
					"property": "ToRecipients",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Groups Calendar Group Calendars Calendar Events Event Forward"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendarGroups/{calendarGroup-id}/calendars/{calendar-id}/events/{event-id}/microsoft.graph.snoozeReminder",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Groups Calendar Group Calendars Calendar Events Event Snooze Reminder"
					]
				}
			}
		},
		{
			"displayName": "New Reminder Time",
			"name": "NewReminderTime",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "NewReminderTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Groups Calendar Group Calendars Calendar Events Event Snooze Reminder"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendarGroups/{calendarGroup-id}/calendars/{calendar-id}/events/{event-id}/microsoft.graph.tentativelyAccept",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Groups Calendar Group Calendars Calendar Events Event Tentatively Accept"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "Comment",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "Comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Groups Calendar Group Calendars Calendar Events Event Tentatively Accept"
					]
				}
			}
		},
		{
			"displayName": "Proposed New Time",
			"name": "ProposedNewTime",
			"type": "json",
			"default": "{\n  \"end\": {},\n  \"start\": {}\n}",
			"routing": {
				"send": {
					"property": "ProposedNewTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Groups Calendar Group Calendars Calendar Events Event Tentatively Accept"
					]
				}
			}
		},
		{
			"displayName": "Send Response",
			"name": "SendResponse",
			"type": "boolean",
			"default": false,
			"routing": {
				"send": {
					"property": "SendResponse",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Groups Calendar Group Calendars Calendar Events Event Tentatively Accept"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendarGroups/{calendarGroup-id}/calendars/{calendar-id}/microsoft.graph.getSchedule",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Groups Calendar Group Calendars Calendar Get Schedule"
					]
				}
			}
		},
		{
			"displayName": "Availability View Interval",
			"name": "AvailabilityViewInterval",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "AvailabilityViewInterval",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Groups Calendar Group Calendars Calendar Get Schedule"
					]
				}
			}
		},
		{
			"displayName": "End Time",
			"name": "EndTime",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "EndTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Groups Calendar Group Calendars Calendar Get Schedule"
					]
				}
			}
		},
		{
			"displayName": "Schedules",
			"name": "Schedules",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "Schedules",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Groups Calendar Group Calendars Calendar Get Schedule"
					]
				}
			}
		},
		{
			"displayName": "Start Time",
			"name": "StartTime",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "StartTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar Groups Calendar Group Calendars Calendar Get Schedule"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendarView/{event-id}/attachments/microsoft.graph.createUploadSession",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar View Event Attachments Create Upload Session"
					]
				}
			}
		},
		{
			"displayName": "Attachment Item",
			"name": "AttachmentItem",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "AttachmentItem",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar View Event Attachments Create Upload Session"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendarView/{event-id}/instances/{event-id1}/attachments/microsoft.graph.createUploadSession",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar View Event Instances Event Attachments Create Upload Session"
					]
				}
			}
		},
		{
			"displayName": "Attachment Item",
			"name": "AttachmentItem",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "AttachmentItem",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar View Event Instances Event Attachments Create Upload Session"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendarView/{event-id}/instances/{event-id1}/microsoft.graph.accept",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar View Event Instances Event Accept"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "Comment",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "Comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar View Event Instances Event Accept"
					]
				}
			}
		},
		{
			"displayName": "Send Response",
			"name": "SendResponse",
			"type": "boolean",
			"default": false,
			"routing": {
				"send": {
					"property": "SendResponse",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar View Event Instances Event Accept"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendarView/{event-id}/instances/{event-id1}/microsoft.graph.cancel",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar View Event Instances Event Cancel"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "Comment",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "Comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar View Event Instances Event Cancel"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendarView/{event-id}/instances/{event-id1}/microsoft.graph.decline",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar View Event Instances Event Decline"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "Comment",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "Comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar View Event Instances Event Decline"
					]
				}
			}
		},
		{
			"displayName": "Proposed New Time",
			"name": "ProposedNewTime",
			"type": "json",
			"default": "{\n  \"end\": {},\n  \"start\": {}\n}",
			"routing": {
				"send": {
					"property": "ProposedNewTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar View Event Instances Event Decline"
					]
				}
			}
		},
		{
			"displayName": "Send Response",
			"name": "SendResponse",
			"type": "boolean",
			"default": false,
			"routing": {
				"send": {
					"property": "SendResponse",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar View Event Instances Event Decline"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendarView/{event-id}/instances/{event-id1}/microsoft.graph.dismissReminder",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar View Event Instances Event Dismiss Reminder"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendarView/{event-id}/instances/{event-id1}/microsoft.graph.forward",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar View Event Instances Event Forward"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "Comment",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "Comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar View Event Instances Event Forward"
					]
				}
			}
		},
		{
			"displayName": "To Recipients",
			"name": "ToRecipients",
			"type": "json",
			"default": "[\n  {\n    \"emailAddress\": {}\n  }\n]",
			"routing": {
				"send": {
					"property": "ToRecipients",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar View Event Instances Event Forward"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendarView/{event-id}/instances/{event-id1}/microsoft.graph.snoozeReminder",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar View Event Instances Event Snooze Reminder"
					]
				}
			}
		},
		{
			"displayName": "New Reminder Time",
			"name": "NewReminderTime",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "NewReminderTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar View Event Instances Event Snooze Reminder"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendarView/{event-id}/instances/{event-id1}/microsoft.graph.tentativelyAccept",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar View Event Instances Event Tentatively Accept"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "Comment",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "Comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar View Event Instances Event Tentatively Accept"
					]
				}
			}
		},
		{
			"displayName": "Proposed New Time",
			"name": "ProposedNewTime",
			"type": "json",
			"default": "{\n  \"end\": {},\n  \"start\": {}\n}",
			"routing": {
				"send": {
					"property": "ProposedNewTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar View Event Instances Event Tentatively Accept"
					]
				}
			}
		},
		{
			"displayName": "Send Response",
			"name": "SendResponse",
			"type": "boolean",
			"default": false,
			"routing": {
				"send": {
					"property": "SendResponse",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar View Event Instances Event Tentatively Accept"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendarView/{event-id}/microsoft.graph.accept",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar View Event Accept"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "Comment",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "Comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar View Event Accept"
					]
				}
			}
		},
		{
			"displayName": "Send Response",
			"name": "SendResponse",
			"type": "boolean",
			"default": false,
			"routing": {
				"send": {
					"property": "SendResponse",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar View Event Accept"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendarView/{event-id}/microsoft.graph.cancel",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar View Event Cancel"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "Comment",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "Comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar View Event Cancel"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendarView/{event-id}/microsoft.graph.decline",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar View Event Decline"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "Comment",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "Comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar View Event Decline"
					]
				}
			}
		},
		{
			"displayName": "Proposed New Time",
			"name": "ProposedNewTime",
			"type": "json",
			"default": "{\n  \"end\": {},\n  \"start\": {}\n}",
			"routing": {
				"send": {
					"property": "ProposedNewTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar View Event Decline"
					]
				}
			}
		},
		{
			"displayName": "Send Response",
			"name": "SendResponse",
			"type": "boolean",
			"default": false,
			"routing": {
				"send": {
					"property": "SendResponse",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar View Event Decline"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendarView/{event-id}/microsoft.graph.dismissReminder",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar View Event Dismiss Reminder"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendarView/{event-id}/microsoft.graph.forward",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar View Event Forward"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "Comment",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "Comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar View Event Forward"
					]
				}
			}
		},
		{
			"displayName": "To Recipients",
			"name": "ToRecipients",
			"type": "json",
			"default": "[\n  {\n    \"emailAddress\": {}\n  }\n]",
			"routing": {
				"send": {
					"property": "ToRecipients",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar View Event Forward"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendarView/{event-id}/microsoft.graph.snoozeReminder",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar View Event Snooze Reminder"
					]
				}
			}
		},
		{
			"displayName": "New Reminder Time",
			"name": "NewReminderTime",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "NewReminderTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar View Event Snooze Reminder"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendarView/{event-id}/microsoft.graph.tentativelyAccept",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar View Event Tentatively Accept"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "Comment",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "Comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar View Event Tentatively Accept"
					]
				}
			}
		},
		{
			"displayName": "Proposed New Time",
			"name": "ProposedNewTime",
			"type": "json",
			"default": "{\n  \"end\": {},\n  \"start\": {}\n}",
			"routing": {
				"send": {
					"property": "ProposedNewTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar View Event Tentatively Accept"
					]
				}
			}
		},
		{
			"displayName": "Send Response",
			"name": "SendResponse",
			"type": "boolean",
			"default": false,
			"routing": {
				"send": {
					"property": "SendResponse",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendar View Event Tentatively Accept"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendars/{calendar-id}/calendarView/{event-id}/attachments/microsoft.graph.createUploadSession",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendars Calendar Calendar View Event Attachments Create Upload Session"
					]
				}
			}
		},
		{
			"displayName": "Attachment Item",
			"name": "AttachmentItem",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "AttachmentItem",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendars Calendar Calendar View Event Attachments Create Upload Session"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendars/{calendar-id}/calendarView/{event-id}/instances/{event-id1}/attachments/microsoft.graph.createUploadSession",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendars Calendar Calendar View Event Instances Event Attachments Create Upload Session"
					]
				}
			}
		},
		{
			"displayName": "Attachment Item",
			"name": "AttachmentItem",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "AttachmentItem",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendars Calendar Calendar View Event Instances Event Attachments Create Upload Session"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendars/{calendar-id}/calendarView/{event-id}/instances/{event-id1}/microsoft.graph.accept",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendars Calendar Calendar View Event Instances Event Accept"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "Comment",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "Comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendars Calendar Calendar View Event Instances Event Accept"
					]
				}
			}
		},
		{
			"displayName": "Send Response",
			"name": "SendResponse",
			"type": "boolean",
			"default": false,
			"routing": {
				"send": {
					"property": "SendResponse",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendars Calendar Calendar View Event Instances Event Accept"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendars/{calendar-id}/calendarView/{event-id}/instances/{event-id1}/microsoft.graph.cancel",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendars Calendar Calendar View Event Instances Event Cancel"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "Comment",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "Comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendars Calendar Calendar View Event Instances Event Cancel"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendars/{calendar-id}/calendarView/{event-id}/instances/{event-id1}/microsoft.graph.decline",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendars Calendar Calendar View Event Instances Event Decline"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "Comment",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "Comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendars Calendar Calendar View Event Instances Event Decline"
					]
				}
			}
		},
		{
			"displayName": "Proposed New Time",
			"name": "ProposedNewTime",
			"type": "json",
			"default": "{\n  \"end\": {},\n  \"start\": {}\n}",
			"routing": {
				"send": {
					"property": "ProposedNewTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendars Calendar Calendar View Event Instances Event Decline"
					]
				}
			}
		},
		{
			"displayName": "Send Response",
			"name": "SendResponse",
			"type": "boolean",
			"default": false,
			"routing": {
				"send": {
					"property": "SendResponse",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendars Calendar Calendar View Event Instances Event Decline"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendars/{calendar-id}/calendarView/{event-id}/instances/{event-id1}/microsoft.graph.dismissReminder",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendars Calendar Calendar View Event Instances Event Dismiss Reminder"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendars/{calendar-id}/calendarView/{event-id}/instances/{event-id1}/microsoft.graph.forward",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendars Calendar Calendar View Event Instances Event Forward"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "Comment",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "Comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendars Calendar Calendar View Event Instances Event Forward"
					]
				}
			}
		},
		{
			"displayName": "To Recipients",
			"name": "ToRecipients",
			"type": "json",
			"default": "[\n  {\n    \"emailAddress\": {}\n  }\n]",
			"routing": {
				"send": {
					"property": "ToRecipients",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendars Calendar Calendar View Event Instances Event Forward"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendars/{calendar-id}/calendarView/{event-id}/instances/{event-id1}/microsoft.graph.snoozeReminder",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendars Calendar Calendar View Event Instances Event Snooze Reminder"
					]
				}
			}
		},
		{
			"displayName": "New Reminder Time",
			"name": "NewReminderTime",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "NewReminderTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendars Calendar Calendar View Event Instances Event Snooze Reminder"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendars/{calendar-id}/calendarView/{event-id}/instances/{event-id1}/microsoft.graph.tentativelyAccept",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendars Calendar Calendar View Event Instances Event Tentatively Accept"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "Comment",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "Comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendars Calendar Calendar View Event Instances Event Tentatively Accept"
					]
				}
			}
		},
		{
			"displayName": "Proposed New Time",
			"name": "ProposedNewTime",
			"type": "json",
			"default": "{\n  \"end\": {},\n  \"start\": {}\n}",
			"routing": {
				"send": {
					"property": "ProposedNewTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendars Calendar Calendar View Event Instances Event Tentatively Accept"
					]
				}
			}
		},
		{
			"displayName": "Send Response",
			"name": "SendResponse",
			"type": "boolean",
			"default": false,
			"routing": {
				"send": {
					"property": "SendResponse",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendars Calendar Calendar View Event Instances Event Tentatively Accept"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendars/{calendar-id}/calendarView/{event-id}/microsoft.graph.accept",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendars Calendar Calendar View Event Accept"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "Comment",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "Comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendars Calendar Calendar View Event Accept"
					]
				}
			}
		},
		{
			"displayName": "Send Response",
			"name": "SendResponse",
			"type": "boolean",
			"default": false,
			"routing": {
				"send": {
					"property": "SendResponse",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendars Calendar Calendar View Event Accept"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendars/{calendar-id}/calendarView/{event-id}/microsoft.graph.cancel",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendars Calendar Calendar View Event Cancel"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "Comment",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "Comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendars Calendar Calendar View Event Cancel"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendars/{calendar-id}/calendarView/{event-id}/microsoft.graph.decline",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendars Calendar Calendar View Event Decline"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "Comment",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "Comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendars Calendar Calendar View Event Decline"
					]
				}
			}
		},
		{
			"displayName": "Proposed New Time",
			"name": "ProposedNewTime",
			"type": "json",
			"default": "{\n  \"end\": {},\n  \"start\": {}\n}",
			"routing": {
				"send": {
					"property": "ProposedNewTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendars Calendar Calendar View Event Decline"
					]
				}
			}
		},
		{
			"displayName": "Send Response",
			"name": "SendResponse",
			"type": "boolean",
			"default": false,
			"routing": {
				"send": {
					"property": "SendResponse",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendars Calendar Calendar View Event Decline"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendars/{calendar-id}/calendarView/{event-id}/microsoft.graph.dismissReminder",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendars Calendar Calendar View Event Dismiss Reminder"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendars/{calendar-id}/calendarView/{event-id}/microsoft.graph.forward",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendars Calendar Calendar View Event Forward"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "Comment",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "Comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendars Calendar Calendar View Event Forward"
					]
				}
			}
		},
		{
			"displayName": "To Recipients",
			"name": "ToRecipients",
			"type": "json",
			"default": "[\n  {\n    \"emailAddress\": {}\n  }\n]",
			"routing": {
				"send": {
					"property": "ToRecipients",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendars Calendar Calendar View Event Forward"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendars/{calendar-id}/calendarView/{event-id}/microsoft.graph.snoozeReminder",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendars Calendar Calendar View Event Snooze Reminder"
					]
				}
			}
		},
		{
			"displayName": "New Reminder Time",
			"name": "NewReminderTime",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "NewReminderTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendars Calendar Calendar View Event Snooze Reminder"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendars/{calendar-id}/calendarView/{event-id}/microsoft.graph.tentativelyAccept",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendars Calendar Calendar View Event Tentatively Accept"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "Comment",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "Comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendars Calendar Calendar View Event Tentatively Accept"
					]
				}
			}
		},
		{
			"displayName": "Proposed New Time",
			"name": "ProposedNewTime",
			"type": "json",
			"default": "{\n  \"end\": {},\n  \"start\": {}\n}",
			"routing": {
				"send": {
					"property": "ProposedNewTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendars Calendar Calendar View Event Tentatively Accept"
					]
				}
			}
		},
		{
			"displayName": "Send Response",
			"name": "SendResponse",
			"type": "boolean",
			"default": false,
			"routing": {
				"send": {
					"property": "SendResponse",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendars Calendar Calendar View Event Tentatively Accept"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendars/{calendar-id}/events/{event-id}/attachments/microsoft.graph.createUploadSession",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendars Calendar Events Event Attachments Create Upload Session"
					]
				}
			}
		},
		{
			"displayName": "Attachment Item",
			"name": "AttachmentItem",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "AttachmentItem",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendars Calendar Events Event Attachments Create Upload Session"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendars/{calendar-id}/events/{event-id}/instances/{event-id1}/attachments/microsoft.graph.createUploadSession",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendars Calendar Events Event Instances Event Attachments Create Upload Session"
					]
				}
			}
		},
		{
			"displayName": "Attachment Item",
			"name": "AttachmentItem",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "AttachmentItem",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendars Calendar Events Event Instances Event Attachments Create Upload Session"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendars/{calendar-id}/events/{event-id}/instances/{event-id1}/microsoft.graph.accept",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendars Calendar Events Event Instances Event Accept"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "Comment",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "Comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendars Calendar Events Event Instances Event Accept"
					]
				}
			}
		},
		{
			"displayName": "Send Response",
			"name": "SendResponse",
			"type": "boolean",
			"default": false,
			"routing": {
				"send": {
					"property": "SendResponse",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendars Calendar Events Event Instances Event Accept"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendars/{calendar-id}/events/{event-id}/instances/{event-id1}/microsoft.graph.cancel",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendars Calendar Events Event Instances Event Cancel"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "Comment",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "Comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendars Calendar Events Event Instances Event Cancel"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendars/{calendar-id}/events/{event-id}/instances/{event-id1}/microsoft.graph.decline",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendars Calendar Events Event Instances Event Decline"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "Comment",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "Comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendars Calendar Events Event Instances Event Decline"
					]
				}
			}
		},
		{
			"displayName": "Proposed New Time",
			"name": "ProposedNewTime",
			"type": "json",
			"default": "{\n  \"end\": {},\n  \"start\": {}\n}",
			"routing": {
				"send": {
					"property": "ProposedNewTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendars Calendar Events Event Instances Event Decline"
					]
				}
			}
		},
		{
			"displayName": "Send Response",
			"name": "SendResponse",
			"type": "boolean",
			"default": false,
			"routing": {
				"send": {
					"property": "SendResponse",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendars Calendar Events Event Instances Event Decline"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendars/{calendar-id}/events/{event-id}/instances/{event-id1}/microsoft.graph.dismissReminder",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendars Calendar Events Event Instances Event Dismiss Reminder"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendars/{calendar-id}/events/{event-id}/instances/{event-id1}/microsoft.graph.forward",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendars Calendar Events Event Instances Event Forward"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "Comment",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "Comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendars Calendar Events Event Instances Event Forward"
					]
				}
			}
		},
		{
			"displayName": "To Recipients",
			"name": "ToRecipients",
			"type": "json",
			"default": "[\n  {\n    \"emailAddress\": {}\n  }\n]",
			"routing": {
				"send": {
					"property": "ToRecipients",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendars Calendar Events Event Instances Event Forward"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendars/{calendar-id}/events/{event-id}/instances/{event-id1}/microsoft.graph.snoozeReminder",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendars Calendar Events Event Instances Event Snooze Reminder"
					]
				}
			}
		},
		{
			"displayName": "New Reminder Time",
			"name": "NewReminderTime",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "NewReminderTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendars Calendar Events Event Instances Event Snooze Reminder"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendars/{calendar-id}/events/{event-id}/instances/{event-id1}/microsoft.graph.tentativelyAccept",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendars Calendar Events Event Instances Event Tentatively Accept"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "Comment",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "Comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendars Calendar Events Event Instances Event Tentatively Accept"
					]
				}
			}
		},
		{
			"displayName": "Proposed New Time",
			"name": "ProposedNewTime",
			"type": "json",
			"default": "{\n  \"end\": {},\n  \"start\": {}\n}",
			"routing": {
				"send": {
					"property": "ProposedNewTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendars Calendar Events Event Instances Event Tentatively Accept"
					]
				}
			}
		},
		{
			"displayName": "Send Response",
			"name": "SendResponse",
			"type": "boolean",
			"default": false,
			"routing": {
				"send": {
					"property": "SendResponse",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendars Calendar Events Event Instances Event Tentatively Accept"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendars/{calendar-id}/events/{event-id}/microsoft.graph.accept",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendars Calendar Events Event Accept"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "Comment",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "Comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendars Calendar Events Event Accept"
					]
				}
			}
		},
		{
			"displayName": "Send Response",
			"name": "SendResponse",
			"type": "boolean",
			"default": false,
			"routing": {
				"send": {
					"property": "SendResponse",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendars Calendar Events Event Accept"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendars/{calendar-id}/events/{event-id}/microsoft.graph.cancel",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendars Calendar Events Event Cancel"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "Comment",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "Comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendars Calendar Events Event Cancel"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendars/{calendar-id}/events/{event-id}/microsoft.graph.decline",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendars Calendar Events Event Decline"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "Comment",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "Comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendars Calendar Events Event Decline"
					]
				}
			}
		},
		{
			"displayName": "Proposed New Time",
			"name": "ProposedNewTime",
			"type": "json",
			"default": "{\n  \"end\": {},\n  \"start\": {}\n}",
			"routing": {
				"send": {
					"property": "ProposedNewTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendars Calendar Events Event Decline"
					]
				}
			}
		},
		{
			"displayName": "Send Response",
			"name": "SendResponse",
			"type": "boolean",
			"default": false,
			"routing": {
				"send": {
					"property": "SendResponse",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendars Calendar Events Event Decline"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendars/{calendar-id}/events/{event-id}/microsoft.graph.dismissReminder",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendars Calendar Events Event Dismiss Reminder"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendars/{calendar-id}/events/{event-id}/microsoft.graph.forward",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendars Calendar Events Event Forward"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "Comment",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "Comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendars Calendar Events Event Forward"
					]
				}
			}
		},
		{
			"displayName": "To Recipients",
			"name": "ToRecipients",
			"type": "json",
			"default": "[\n  {\n    \"emailAddress\": {}\n  }\n]",
			"routing": {
				"send": {
					"property": "ToRecipients",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendars Calendar Events Event Forward"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendars/{calendar-id}/events/{event-id}/microsoft.graph.snoozeReminder",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendars Calendar Events Event Snooze Reminder"
					]
				}
			}
		},
		{
			"displayName": "New Reminder Time",
			"name": "NewReminderTime",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "NewReminderTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendars Calendar Events Event Snooze Reminder"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendars/{calendar-id}/events/{event-id}/microsoft.graph.tentativelyAccept",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendars Calendar Events Event Tentatively Accept"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "Comment",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "Comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendars Calendar Events Event Tentatively Accept"
					]
				}
			}
		},
		{
			"displayName": "Proposed New Time",
			"name": "ProposedNewTime",
			"type": "json",
			"default": "{\n  \"end\": {},\n  \"start\": {}\n}",
			"routing": {
				"send": {
					"property": "ProposedNewTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendars Calendar Events Event Tentatively Accept"
					]
				}
			}
		},
		{
			"displayName": "Send Response",
			"name": "SendResponse",
			"type": "boolean",
			"default": false,
			"routing": {
				"send": {
					"property": "SendResponse",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendars Calendar Events Event Tentatively Accept"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/calendars/{calendar-id}/microsoft.graph.getSchedule",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendars Calendar Get Schedule"
					]
				}
			}
		},
		{
			"displayName": "Availability View Interval",
			"name": "AvailabilityViewInterval",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "AvailabilityViewInterval",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendars Calendar Get Schedule"
					]
				}
			}
		},
		{
			"displayName": "End Time",
			"name": "EndTime",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "EndTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendars Calendar Get Schedule"
					]
				}
			}
		},
		{
			"displayName": "Schedules",
			"name": "Schedules",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "Schedules",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendars Calendar Get Schedule"
					]
				}
			}
		},
		{
			"displayName": "Start Time",
			"name": "StartTime",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "StartTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Calendars Calendar Get Schedule"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/chats/{chat-id}/installedApps/{teamsAppInstallation-id}/microsoft.graph.upgrade",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Chats Chat Installed Apps Teams App Installation Upgrade"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/chats/{chat-id}/members/microsoft.graph.add",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Chats Chat Members Add"
					]
				}
			}
		},
		{
			"displayName": "Values",
			"name": "values",
			"type": "json",
			"default": "[\n  {\n    \"roles\": [\n      null\n    ]\n  }\n]",
			"routing": {
				"send": {
					"property": "values",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Chats Chat Members Add"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/chats/{chat-id}/messages/{chatMessage-id}/microsoft.graph.softDelete",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Chats Chat Messages Chat Message Soft Delete"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/chats/{chat-id}/messages/{chatMessage-id}/microsoft.graph.undoSoftDelete",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Chats Chat Messages Chat Message Undo Soft Delete"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/chats/{chat-id}/messages/{chatMessage-id}/replies/{chatMessage-id1}/microsoft.graph.softDelete",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Chats Chat Messages Chat Message Replies Chat Message Soft Delete"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/chats/{chat-id}/messages/{chatMessage-id}/replies/{chatMessage-id1}/microsoft.graph.undoSoftDelete",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Chats Chat Messages Chat Message Replies Chat Message Undo Soft Delete"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/chats/{chat-id}/microsoft.graph.hideForUser",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Chats Chat Hide For User"
					]
				}
			}
		},
		{
			"displayName": "User",
			"name": "user",
			"type": "string",
			"default": {
				"@odata.type": "#microsoft.graph.teamworkUserIdentity"
			},
			"routing": {
				"send": {
					"property": "user",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Chats Chat Hide For User"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/chats/{chat-id}/microsoft.graph.markChatReadForUser",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Chats Chat Mark Chat Read For User"
					]
				}
			}
		},
		{
			"displayName": "User",
			"name": "user",
			"type": "string",
			"default": {
				"@odata.type": "#microsoft.graph.teamworkUserIdentity"
			},
			"routing": {
				"send": {
					"property": "user",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Chats Chat Mark Chat Read For User"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/chats/{chat-id}/microsoft.graph.markChatUnreadForUser",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Chats Chat Mark Chat Unread For User"
					]
				}
			}
		},
		{
			"displayName": "Last Message Read Date Time",
			"name": "lastMessageReadDateTime",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "lastMessageReadDateTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Chats Chat Mark Chat Unread For User"
					]
				}
			}
		},
		{
			"displayName": "User",
			"name": "user",
			"type": "string",
			"default": {
				"@odata.type": "#microsoft.graph.teamworkUserIdentity"
			},
			"routing": {
				"send": {
					"property": "user",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Chats Chat Mark Chat Unread For User"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/chats/{chat-id}/microsoft.graph.sendActivityNotification",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Chats Chat Send Activity Notification"
					]
				}
			}
		},
		{
			"displayName": "Activity Type",
			"name": "activityType",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "activityType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Chats Chat Send Activity Notification"
					]
				}
			}
		},
		{
			"displayName": "Chain ID",
			"name": "chainId",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "chainId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Chats Chat Send Activity Notification"
					]
				}
			}
		},
		{
			"displayName": "Preview Text",
			"name": "previewText",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "previewText",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Chats Chat Send Activity Notification"
					]
				}
			}
		},
		{
			"displayName": "Recipient",
			"name": "recipient",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "recipient",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Chats Chat Send Activity Notification"
					]
				}
			}
		},
		{
			"displayName": "Template Parameters",
			"name": "templateParameters",
			"type": "json",
			"default": "[\n  {}\n]",
			"routing": {
				"send": {
					"property": "templateParameters",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Chats Chat Send Activity Notification"
					]
				}
			}
		},
		{
			"displayName": "Topic",
			"name": "topic",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "topic",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Chats Chat Send Activity Notification"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/chats/{chat-id}/microsoft.graph.unhideForUser",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Chats Chat Unhide For User"
					]
				}
			}
		},
		{
			"displayName": "User",
			"name": "user",
			"type": "string",
			"default": {
				"@odata.type": "#microsoft.graph.teamworkUserIdentity"
			},
			"routing": {
				"send": {
					"property": "user",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Chats Chat Unhide For User"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/events/{event-id}/attachments/microsoft.graph.createUploadSession",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Events Event Attachments Create Upload Session"
					]
				}
			}
		},
		{
			"displayName": "Attachment Item",
			"name": "AttachmentItem",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "AttachmentItem",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Events Event Attachments Create Upload Session"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/events/{event-id}/instances/{event-id1}/attachments/microsoft.graph.createUploadSession",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Events Event Instances Event Attachments Create Upload Session"
					]
				}
			}
		},
		{
			"displayName": "Attachment Item",
			"name": "AttachmentItem",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "AttachmentItem",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Events Event Instances Event Attachments Create Upload Session"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/events/{event-id}/instances/{event-id1}/microsoft.graph.accept",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Events Event Instances Event Accept"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "Comment",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "Comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Events Event Instances Event Accept"
					]
				}
			}
		},
		{
			"displayName": "Send Response",
			"name": "SendResponse",
			"type": "boolean",
			"default": false,
			"routing": {
				"send": {
					"property": "SendResponse",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Events Event Instances Event Accept"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/events/{event-id}/instances/{event-id1}/microsoft.graph.cancel",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Events Event Instances Event Cancel"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "Comment",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "Comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Events Event Instances Event Cancel"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/events/{event-id}/instances/{event-id1}/microsoft.graph.decline",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Events Event Instances Event Decline"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "Comment",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "Comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Events Event Instances Event Decline"
					]
				}
			}
		},
		{
			"displayName": "Proposed New Time",
			"name": "ProposedNewTime",
			"type": "json",
			"default": "{\n  \"end\": {},\n  \"start\": {}\n}",
			"routing": {
				"send": {
					"property": "ProposedNewTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Events Event Instances Event Decline"
					]
				}
			}
		},
		{
			"displayName": "Send Response",
			"name": "SendResponse",
			"type": "boolean",
			"default": false,
			"routing": {
				"send": {
					"property": "SendResponse",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Events Event Instances Event Decline"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/events/{event-id}/instances/{event-id1}/microsoft.graph.dismissReminder",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Events Event Instances Event Dismiss Reminder"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/events/{event-id}/instances/{event-id1}/microsoft.graph.forward",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Events Event Instances Event Forward"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "Comment",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "Comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Events Event Instances Event Forward"
					]
				}
			}
		},
		{
			"displayName": "To Recipients",
			"name": "ToRecipients",
			"type": "json",
			"default": "[\n  {\n    \"emailAddress\": {}\n  }\n]",
			"routing": {
				"send": {
					"property": "ToRecipients",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Events Event Instances Event Forward"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/events/{event-id}/instances/{event-id1}/microsoft.graph.snoozeReminder",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Events Event Instances Event Snooze Reminder"
					]
				}
			}
		},
		{
			"displayName": "New Reminder Time",
			"name": "NewReminderTime",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "NewReminderTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Events Event Instances Event Snooze Reminder"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/events/{event-id}/instances/{event-id1}/microsoft.graph.tentativelyAccept",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Events Event Instances Event Tentatively Accept"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "Comment",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "Comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Events Event Instances Event Tentatively Accept"
					]
				}
			}
		},
		{
			"displayName": "Proposed New Time",
			"name": "ProposedNewTime",
			"type": "json",
			"default": "{\n  \"end\": {},\n  \"start\": {}\n}",
			"routing": {
				"send": {
					"property": "ProposedNewTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Events Event Instances Event Tentatively Accept"
					]
				}
			}
		},
		{
			"displayName": "Send Response",
			"name": "SendResponse",
			"type": "boolean",
			"default": false,
			"routing": {
				"send": {
					"property": "SendResponse",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Events Event Instances Event Tentatively Accept"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/events/{event-id}/microsoft.graph.accept",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Events Event Accept"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "Comment",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "Comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Events Event Accept"
					]
				}
			}
		},
		{
			"displayName": "Send Response",
			"name": "SendResponse",
			"type": "boolean",
			"default": false,
			"routing": {
				"send": {
					"property": "SendResponse",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Events Event Accept"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/events/{event-id}/microsoft.graph.cancel",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Events Event Cancel"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "Comment",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "Comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Events Event Cancel"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/events/{event-id}/microsoft.graph.decline",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Events Event Decline"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "Comment",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "Comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Events Event Decline"
					]
				}
			}
		},
		{
			"displayName": "Proposed New Time",
			"name": "ProposedNewTime",
			"type": "json",
			"default": "{\n  \"end\": {},\n  \"start\": {}\n}",
			"routing": {
				"send": {
					"property": "ProposedNewTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Events Event Decline"
					]
				}
			}
		},
		{
			"displayName": "Send Response",
			"name": "SendResponse",
			"type": "boolean",
			"default": false,
			"routing": {
				"send": {
					"property": "SendResponse",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Events Event Decline"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/events/{event-id}/microsoft.graph.dismissReminder",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Events Event Dismiss Reminder"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/events/{event-id}/microsoft.graph.forward",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Events Event Forward"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "Comment",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "Comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Events Event Forward"
					]
				}
			}
		},
		{
			"displayName": "To Recipients",
			"name": "ToRecipients",
			"type": "json",
			"default": "[\n  {\n    \"emailAddress\": {}\n  }\n]",
			"routing": {
				"send": {
					"property": "ToRecipients",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Events Event Forward"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/events/{event-id}/microsoft.graph.snoozeReminder",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Events Event Snooze Reminder"
					]
				}
			}
		},
		{
			"displayName": "New Reminder Time",
			"name": "NewReminderTime",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "NewReminderTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Events Event Snooze Reminder"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/events/{event-id}/microsoft.graph.tentativelyAccept",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Events Event Tentatively Accept"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "Comment",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "Comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Events Event Tentatively Accept"
					]
				}
			}
		},
		{
			"displayName": "Proposed New Time",
			"name": "ProposedNewTime",
			"type": "json",
			"default": "{\n  \"end\": {},\n  \"start\": {}\n}",
			"routing": {
				"send": {
					"property": "ProposedNewTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Events Event Tentatively Accept"
					]
				}
			}
		},
		{
			"displayName": "Send Response",
			"name": "SendResponse",
			"type": "boolean",
			"default": false,
			"routing": {
				"send": {
					"property": "SendResponse",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Events Event Tentatively Accept"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/joinedTeams/{team-id}/channels/{channel-id}/members/microsoft.graph.add",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Joined Teams Team Channels Channel Members Add"
					]
				}
			}
		},
		{
			"displayName": "Values",
			"name": "values",
			"type": "json",
			"default": "[\n  {\n    \"roles\": [\n      null\n    ]\n  }\n]",
			"routing": {
				"send": {
					"property": "values",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Joined Teams Team Channels Channel Members Add"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/joinedTeams/{team-id}/channels/{channel-id}/messages/{chatMessage-id}/microsoft.graph.softDelete",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Joined Teams Team Channels Channel Messages Chat Message Soft Delete"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/joinedTeams/{team-id}/channels/{channel-id}/messages/{chatMessage-id}/microsoft.graph.undoSoftDelete",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Joined Teams Team Channels Channel Messages Chat Message Undo Soft Delete"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/joinedTeams/{team-id}/channels/{channel-id}/messages/{chatMessage-id}/replies/{chatMessage-id1}/microsoft.graph.softDelete",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Joined Teams Team Channels Channel Messages Chat Message Replies Chat Message Soft Delete"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/joinedTeams/{team-id}/channels/{channel-id}/messages/{chatMessage-id}/replies/{chatMessage-id1}/microsoft.graph.undoSoftDelete",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Joined Teams Team Channels Channel Messages Chat Message Replies Chat Message Undo Soft Delete"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/joinedTeams/{team-id}/channels/{channel-id}/microsoft.graph.completeMigration",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Joined Teams Team Channels Channel Complete Migration"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/joinedTeams/{team-id}/channels/{channel-id}/microsoft.graph.provisionEmail",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Joined Teams Team Channels Channel Provision Email"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/joinedTeams/{team-id}/channels/{channel-id}/microsoft.graph.removeEmail",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Joined Teams Team Channels Channel Remove Email"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/joinedTeams/{team-id}/installedApps/{teamsAppInstallation-id}/microsoft.graph.upgrade",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Joined Teams Team Installed Apps Teams App Installation Upgrade"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/joinedTeams/{team-id}/members/microsoft.graph.add",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Joined Teams Team Members Add"
					]
				}
			}
		},
		{
			"displayName": "Values",
			"name": "values",
			"type": "json",
			"default": "[\n  {\n    \"roles\": [\n      null\n    ]\n  }\n]",
			"routing": {
				"send": {
					"property": "values",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Joined Teams Team Members Add"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/joinedTeams/{team-id}/microsoft.graph.archive",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Joined Teams Team Archive"
					]
				}
			}
		},
		{
			"displayName": "Should Set Spo Site Read Only For Members",
			"name": "shouldSetSpoSiteReadOnlyForMembers",
			"type": "boolean",
			"default": false,
			"routing": {
				"send": {
					"property": "shouldSetSpoSiteReadOnlyForMembers",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Joined Teams Team Archive"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/joinedTeams/{team-id}/microsoft.graph.clone",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Joined Teams Team Clone"
					]
				}
			}
		},
		{
			"displayName": "Classification",
			"name": "classification",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "classification",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Joined Teams Team Clone"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Joined Teams Team Clone"
					]
				}
			}
		},
		{
			"displayName": "Display Name",
			"name": "displayName",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "displayName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Joined Teams Team Clone"
					]
				}
			}
		},
		{
			"displayName": "Mail Nickname",
			"name": "mailNickname",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "mailNickname",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Joined Teams Team Clone"
					]
				}
			}
		},
		{
			"displayName": "Parts To Clone",
			"name": "partsToClone",
			"type": "options",
			"default": "apps",
			"options": [
				{
					"name": "Apps",
					"value": "apps"
				},
				{
					"name": "Tabs",
					"value": "tabs"
				},
				{
					"name": "Settings",
					"value": "settings"
				},
				{
					"name": "Channels",
					"value": "channels"
				},
				{
					"name": "Members",
					"value": "members"
				}
			],
			"routing": {
				"send": {
					"property": "partsToClone",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Joined Teams Team Clone"
					]
				}
			}
		},
		{
			"displayName": "Visibility",
			"name": "visibility",
			"type": "options",
			"default": "private",
			"options": [
				{
					"name": "Private",
					"value": "private"
				},
				{
					"name": "Public",
					"value": "public"
				},
				{
					"name": "Hidden Membership",
					"value": "hiddenMembership"
				},
				{
					"name": "Unknown Future Value",
					"value": "unknownFutureValue"
				}
			],
			"routing": {
				"send": {
					"property": "visibility",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Joined Teams Team Clone"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/joinedTeams/{team-id}/microsoft.graph.completeMigration",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Joined Teams Team Complete Migration"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/joinedTeams/{team-id}/microsoft.graph.sendActivityNotification",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Joined Teams Team Send Activity Notification"
					]
				}
			}
		},
		{
			"displayName": "Activity Type",
			"name": "activityType",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "activityType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Joined Teams Team Send Activity Notification"
					]
				}
			}
		},
		{
			"displayName": "Chain ID",
			"name": "chainId",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "chainId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Joined Teams Team Send Activity Notification"
					]
				}
			}
		},
		{
			"displayName": "Preview Text",
			"name": "previewText",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "previewText",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Joined Teams Team Send Activity Notification"
					]
				}
			}
		},
		{
			"displayName": "Recipient",
			"name": "recipient",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "recipient",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Joined Teams Team Send Activity Notification"
					]
				}
			}
		},
		{
			"displayName": "Template Parameters",
			"name": "templateParameters",
			"type": "json",
			"default": "[\n  {}\n]",
			"routing": {
				"send": {
					"property": "templateParameters",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Joined Teams Team Send Activity Notification"
					]
				}
			}
		},
		{
			"displayName": "Topic",
			"name": "topic",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "topic",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Joined Teams Team Send Activity Notification"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/joinedTeams/{team-id}/microsoft.graph.unarchive",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Joined Teams Team Unarchive"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/joinedTeams/{team-id}/primaryChannel/members/microsoft.graph.add",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Joined Teams Team Primary Channel Members Add"
					]
				}
			}
		},
		{
			"displayName": "Values",
			"name": "values",
			"type": "json",
			"default": "[\n  {\n    \"roles\": [\n      null\n    ]\n  }\n]",
			"routing": {
				"send": {
					"property": "values",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Joined Teams Team Primary Channel Members Add"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/joinedTeams/{team-id}/primaryChannel/messages/{chatMessage-id}/microsoft.graph.softDelete",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Joined Teams Team Primary Channel Messages Chat Message Soft Delete"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/joinedTeams/{team-id}/primaryChannel/messages/{chatMessage-id}/microsoft.graph.undoSoftDelete",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Joined Teams Team Primary Channel Messages Chat Message Undo Soft Delete"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/joinedTeams/{team-id}/primaryChannel/messages/{chatMessage-id}/replies/{chatMessage-id1}/microsoft.graph.softDelete",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Joined Teams Team Primary Channel Messages Chat Message Replies Chat Message Soft Delete"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/joinedTeams/{team-id}/primaryChannel/messages/{chatMessage-id}/replies/{chatMessage-id1}/microsoft.graph.undoSoftDelete",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Joined Teams Team Primary Channel Messages Chat Message Replies Chat Message Undo Soft Delete"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/joinedTeams/{team-id}/primaryChannel/microsoft.graph.completeMigration",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Joined Teams Team Primary Channel Complete Migration"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/joinedTeams/{team-id}/primaryChannel/microsoft.graph.provisionEmail",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Joined Teams Team Primary Channel Provision Email"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/joinedTeams/{team-id}/primaryChannel/microsoft.graph.removeEmail",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Joined Teams Team Primary Channel Remove Email"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/joinedTeams/{team-id}/schedule/microsoft.graph.share",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Joined Teams Team Schedule Share"
					]
				}
			}
		},
		{
			"displayName": "End Date Time",
			"name": "endDateTime",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "endDateTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Joined Teams Team Schedule Share"
					]
				}
			}
		},
		{
			"displayName": "Notify Team",
			"name": "notifyTeam",
			"type": "boolean",
			"default": false,
			"routing": {
				"send": {
					"property": "notifyTeam",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Joined Teams Team Schedule Share"
					]
				}
			}
		},
		{
			"displayName": "Start Date Time",
			"name": "startDateTime",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "startDateTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Joined Teams Team Schedule Share"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/mailFolders/{mailFolder-id}/childFolders/{mailFolder-id1}/messages/{message-id}/attachments/microsoft.graph.createUploadSession",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Mail Folders Mail Folder Child Folders Mail Folder Messages Message Attachments Create Upload Session"
					]
				}
			}
		},
		{
			"displayName": "Attachment Item",
			"name": "AttachmentItem",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "AttachmentItem",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Mail Folders Mail Folder Child Folders Mail Folder Messages Message Attachments Create Upload Session"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/mailFolders/{mailFolder-id}/childFolders/{mailFolder-id1}/messages/{message-id}/microsoft.graph.copy",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Mail Folders Mail Folder Child Folders Mail Folder Messages Message Copy"
					]
				}
			}
		},
		{
			"displayName": "Destination ID",
			"name": "DestinationId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "DestinationId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Mail Folders Mail Folder Child Folders Mail Folder Messages Message Copy"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/mailFolders/{mailFolder-id}/childFolders/{mailFolder-id1}/messages/{message-id}/microsoft.graph.createForward",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Mail Folders Mail Folder Child Folders Mail Folder Messages Message Create Forward"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "Comment",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "Comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Mail Folders Mail Folder Child Folders Mail Folder Messages Message Create Forward"
					]
				}
			}
		},
		{
			"displayName": "Message",
			"name": "Message",
			"type": "string",
			"default": {
				"categories": [
					null
				]
			},
			"routing": {
				"send": {
					"property": "Message",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Mail Folders Mail Folder Child Folders Mail Folder Messages Message Create Forward"
					]
				}
			}
		},
		{
			"displayName": "To Recipients",
			"name": "ToRecipients",
			"type": "json",
			"default": "[\n  {\n    \"emailAddress\": {}\n  }\n]",
			"routing": {
				"send": {
					"property": "ToRecipients",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Mail Folders Mail Folder Child Folders Mail Folder Messages Message Create Forward"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/mailFolders/{mailFolder-id}/childFolders/{mailFolder-id1}/messages/{message-id}/microsoft.graph.createReply",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Mail Folders Mail Folder Child Folders Mail Folder Messages Message Create Reply"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "Comment",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "Comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Mail Folders Mail Folder Child Folders Mail Folder Messages Message Create Reply"
					]
				}
			}
		},
		{
			"displayName": "Message",
			"name": "Message",
			"type": "string",
			"default": {
				"categories": [
					null
				]
			},
			"routing": {
				"send": {
					"property": "Message",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Mail Folders Mail Folder Child Folders Mail Folder Messages Message Create Reply"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/mailFolders/{mailFolder-id}/childFolders/{mailFolder-id1}/messages/{message-id}/microsoft.graph.createReplyAll",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Mail Folders Mail Folder Child Folders Mail Folder Messages Message Create Reply All"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "Comment",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "Comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Mail Folders Mail Folder Child Folders Mail Folder Messages Message Create Reply All"
					]
				}
			}
		},
		{
			"displayName": "Message",
			"name": "Message",
			"type": "string",
			"default": {
				"categories": [
					null
				]
			},
			"routing": {
				"send": {
					"property": "Message",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Mail Folders Mail Folder Child Folders Mail Folder Messages Message Create Reply All"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/mailFolders/{mailFolder-id}/childFolders/{mailFolder-id1}/messages/{message-id}/microsoft.graph.forward",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Mail Folders Mail Folder Child Folders Mail Folder Messages Message Forward"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "Comment",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "Comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Mail Folders Mail Folder Child Folders Mail Folder Messages Message Forward"
					]
				}
			}
		},
		{
			"displayName": "Message",
			"name": "Message",
			"type": "string",
			"default": {
				"categories": [
					null
				]
			},
			"routing": {
				"send": {
					"property": "Message",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Mail Folders Mail Folder Child Folders Mail Folder Messages Message Forward"
					]
				}
			}
		},
		{
			"displayName": "To Recipients",
			"name": "ToRecipients",
			"type": "json",
			"default": "[\n  {\n    \"emailAddress\": {}\n  }\n]",
			"routing": {
				"send": {
					"property": "ToRecipients",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Mail Folders Mail Folder Child Folders Mail Folder Messages Message Forward"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/mailFolders/{mailFolder-id}/childFolders/{mailFolder-id1}/messages/{message-id}/microsoft.graph.move",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Mail Folders Mail Folder Child Folders Mail Folder Messages Message Move"
					]
				}
			}
		},
		{
			"displayName": "Destination ID",
			"name": "DestinationId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "DestinationId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Mail Folders Mail Folder Child Folders Mail Folder Messages Message Move"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/mailFolders/{mailFolder-id}/childFolders/{mailFolder-id1}/messages/{message-id}/microsoft.graph.reply",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Mail Folders Mail Folder Child Folders Mail Folder Messages Message Reply"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "Comment",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "Comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Mail Folders Mail Folder Child Folders Mail Folder Messages Message Reply"
					]
				}
			}
		},
		{
			"displayName": "Message",
			"name": "Message",
			"type": "string",
			"default": {
				"categories": [
					null
				]
			},
			"routing": {
				"send": {
					"property": "Message",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Mail Folders Mail Folder Child Folders Mail Folder Messages Message Reply"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/mailFolders/{mailFolder-id}/childFolders/{mailFolder-id1}/messages/{message-id}/microsoft.graph.replyAll",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Mail Folders Mail Folder Child Folders Mail Folder Messages Message Reply All"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "Comment",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "Comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Mail Folders Mail Folder Child Folders Mail Folder Messages Message Reply All"
					]
				}
			}
		},
		{
			"displayName": "Message",
			"name": "Message",
			"type": "string",
			"default": {
				"categories": [
					null
				]
			},
			"routing": {
				"send": {
					"property": "Message",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Mail Folders Mail Folder Child Folders Mail Folder Messages Message Reply All"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/mailFolders/{mailFolder-id}/childFolders/{mailFolder-id1}/messages/{message-id}/microsoft.graph.send",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Mail Folders Mail Folder Child Folders Mail Folder Messages Message Send"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/mailFolders/{mailFolder-id}/childFolders/{mailFolder-id1}/microsoft.graph.copy",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Mail Folders Mail Folder Child Folders Mail Folder Copy"
					]
				}
			}
		},
		{
			"displayName": "Destination ID",
			"name": "DestinationId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "DestinationId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Mail Folders Mail Folder Child Folders Mail Folder Copy"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/mailFolders/{mailFolder-id}/childFolders/{mailFolder-id1}/microsoft.graph.move",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Mail Folders Mail Folder Child Folders Mail Folder Move"
					]
				}
			}
		},
		{
			"displayName": "Destination ID",
			"name": "DestinationId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "DestinationId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Mail Folders Mail Folder Child Folders Mail Folder Move"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/mailFolders/{mailFolder-id}/messages/{message-id}/attachments/microsoft.graph.createUploadSession",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Mail Folders Mail Folder Messages Message Attachments Create Upload Session"
					]
				}
			}
		},
		{
			"displayName": "Attachment Item",
			"name": "AttachmentItem",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "AttachmentItem",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Mail Folders Mail Folder Messages Message Attachments Create Upload Session"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/mailFolders/{mailFolder-id}/messages/{message-id}/microsoft.graph.copy",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Mail Folders Mail Folder Messages Message Copy"
					]
				}
			}
		},
		{
			"displayName": "Destination ID",
			"name": "DestinationId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "DestinationId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Mail Folders Mail Folder Messages Message Copy"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/mailFolders/{mailFolder-id}/messages/{message-id}/microsoft.graph.createForward",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Mail Folders Mail Folder Messages Message Create Forward"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "Comment",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "Comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Mail Folders Mail Folder Messages Message Create Forward"
					]
				}
			}
		},
		{
			"displayName": "Message",
			"name": "Message",
			"type": "string",
			"default": {
				"categories": [
					null
				]
			},
			"routing": {
				"send": {
					"property": "Message",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Mail Folders Mail Folder Messages Message Create Forward"
					]
				}
			}
		},
		{
			"displayName": "To Recipients",
			"name": "ToRecipients",
			"type": "json",
			"default": "[\n  {\n    \"emailAddress\": {}\n  }\n]",
			"routing": {
				"send": {
					"property": "ToRecipients",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Mail Folders Mail Folder Messages Message Create Forward"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/mailFolders/{mailFolder-id}/messages/{message-id}/microsoft.graph.createReply",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Mail Folders Mail Folder Messages Message Create Reply"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "Comment",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "Comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Mail Folders Mail Folder Messages Message Create Reply"
					]
				}
			}
		},
		{
			"displayName": "Message",
			"name": "Message",
			"type": "string",
			"default": {
				"categories": [
					null
				]
			},
			"routing": {
				"send": {
					"property": "Message",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Mail Folders Mail Folder Messages Message Create Reply"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/mailFolders/{mailFolder-id}/messages/{message-id}/microsoft.graph.createReplyAll",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Mail Folders Mail Folder Messages Message Create Reply All"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "Comment",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "Comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Mail Folders Mail Folder Messages Message Create Reply All"
					]
				}
			}
		},
		{
			"displayName": "Message",
			"name": "Message",
			"type": "string",
			"default": {
				"categories": [
					null
				]
			},
			"routing": {
				"send": {
					"property": "Message",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Mail Folders Mail Folder Messages Message Create Reply All"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/mailFolders/{mailFolder-id}/messages/{message-id}/microsoft.graph.forward",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Mail Folders Mail Folder Messages Message Forward"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "Comment",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "Comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Mail Folders Mail Folder Messages Message Forward"
					]
				}
			}
		},
		{
			"displayName": "Message",
			"name": "Message",
			"type": "string",
			"default": {
				"categories": [
					null
				]
			},
			"routing": {
				"send": {
					"property": "Message",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Mail Folders Mail Folder Messages Message Forward"
					]
				}
			}
		},
		{
			"displayName": "To Recipients",
			"name": "ToRecipients",
			"type": "json",
			"default": "[\n  {\n    \"emailAddress\": {}\n  }\n]",
			"routing": {
				"send": {
					"property": "ToRecipients",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Mail Folders Mail Folder Messages Message Forward"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/mailFolders/{mailFolder-id}/messages/{message-id}/microsoft.graph.move",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Mail Folders Mail Folder Messages Message Move"
					]
				}
			}
		},
		{
			"displayName": "Destination ID",
			"name": "DestinationId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "DestinationId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Mail Folders Mail Folder Messages Message Move"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/mailFolders/{mailFolder-id}/messages/{message-id}/microsoft.graph.reply",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Mail Folders Mail Folder Messages Message Reply"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "Comment",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "Comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Mail Folders Mail Folder Messages Message Reply"
					]
				}
			}
		},
		{
			"displayName": "Message",
			"name": "Message",
			"type": "string",
			"default": {
				"categories": [
					null
				]
			},
			"routing": {
				"send": {
					"property": "Message",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Mail Folders Mail Folder Messages Message Reply"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/mailFolders/{mailFolder-id}/messages/{message-id}/microsoft.graph.replyAll",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Mail Folders Mail Folder Messages Message Reply All"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "Comment",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "Comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Mail Folders Mail Folder Messages Message Reply All"
					]
				}
			}
		},
		{
			"displayName": "Message",
			"name": "Message",
			"type": "string",
			"default": {
				"categories": [
					null
				]
			},
			"routing": {
				"send": {
					"property": "Message",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Mail Folders Mail Folder Messages Message Reply All"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/mailFolders/{mailFolder-id}/messages/{message-id}/microsoft.graph.send",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Mail Folders Mail Folder Messages Message Send"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/mailFolders/{mailFolder-id}/microsoft.graph.copy",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Mail Folders Mail Folder Copy"
					]
				}
			}
		},
		{
			"displayName": "Destination ID",
			"name": "DestinationId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "DestinationId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Mail Folders Mail Folder Copy"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/mailFolders/{mailFolder-id}/microsoft.graph.move",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Mail Folders Mail Folder Move"
					]
				}
			}
		},
		{
			"displayName": "Destination ID",
			"name": "DestinationId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "DestinationId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Mail Folders Mail Folder Move"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/managedDevices/{managedDevice-id}/microsoft.graph.bypassActivationLock",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Managed Devices Managed Device Bypass Activation Lock"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/managedDevices/{managedDevice-id}/microsoft.graph.cleanWindowsDevice",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Managed Devices Managed Device Clean Windows Device"
					]
				}
			}
		},
		{
			"displayName": "Keep User Data",
			"name": "keepUserData",
			"type": "boolean",
			"default": false,
			"routing": {
				"send": {
					"property": "keepUserData",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Managed Devices Managed Device Clean Windows Device"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/managedDevices/{managedDevice-id}/microsoft.graph.deleteUserFromSharedAppleDevice",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Managed Devices Managed Device Delete User From Shared Apple Device"
					]
				}
			}
		},
		{
			"displayName": "User Principal Name",
			"name": "userPrincipalName",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "userPrincipalName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Managed Devices Managed Device Delete User From Shared Apple Device"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/managedDevices/{managedDevice-id}/microsoft.graph.disableLostMode",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Managed Devices Managed Device Disable Lost Mode"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/managedDevices/{managedDevice-id}/microsoft.graph.locateDevice",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Managed Devices Managed Device Locate Device"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/managedDevices/{managedDevice-id}/microsoft.graph.logoutSharedAppleDeviceActiveUser",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Managed Devices Managed Device Logout Shared Apple Device Active User"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/managedDevices/{managedDevice-id}/microsoft.graph.rebootNow",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Managed Devices Managed Device Reboot Now"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/managedDevices/{managedDevice-id}/microsoft.graph.recoverPasscode",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Managed Devices Managed Device Recover Passcode"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/managedDevices/{managedDevice-id}/microsoft.graph.remoteLock",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Managed Devices Managed Device Remote Lock"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/managedDevices/{managedDevice-id}/microsoft.graph.requestRemoteAssistance",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Managed Devices Managed Device Request Remote Assistance"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/managedDevices/{managedDevice-id}/microsoft.graph.resetPasscode",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Managed Devices Managed Device Reset Passcode"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/managedDevices/{managedDevice-id}/microsoft.graph.retire",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Managed Devices Managed Device Retire"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/managedDevices/{managedDevice-id}/microsoft.graph.shutDown",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Managed Devices Managed Device Shut Down"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/managedDevices/{managedDevice-id}/microsoft.graph.syncDevice",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Managed Devices Managed Device Sync Device"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/managedDevices/{managedDevice-id}/microsoft.graph.updateWindowsDeviceAccount",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Managed Devices Managed Device Update Windows Device Account"
					]
				}
			}
		},
		{
			"displayName": "Update Windows Device Account Action Parameter",
			"name": "updateWindowsDeviceAccountActionParameter",
			"type": "json",
			"default": "{\n  \"deviceAccount\": {}\n}",
			"routing": {
				"send": {
					"property": "updateWindowsDeviceAccountActionParameter",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Managed Devices Managed Device Update Windows Device Account"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/managedDevices/{managedDevice-id}/microsoft.graph.windowsDefenderScan",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Managed Devices Managed Device Windows Defender Scan"
					]
				}
			}
		},
		{
			"displayName": "Quick Scan",
			"name": "quickScan",
			"type": "boolean",
			"default": false,
			"routing": {
				"send": {
					"property": "quickScan",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Managed Devices Managed Device Windows Defender Scan"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/managedDevices/{managedDevice-id}/microsoft.graph.windowsDefenderUpdateSignatures",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Managed Devices Managed Device Windows Defender Update Signatures"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/managedDevices/{managedDevice-id}/microsoft.graph.wipe",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Managed Devices Managed Device Wipe"
					]
				}
			}
		},
		{
			"displayName": "Keep Enrollment Data",
			"name": "keepEnrollmentData",
			"type": "boolean",
			"default": false,
			"routing": {
				"send": {
					"property": "keepEnrollmentData",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Managed Devices Managed Device Wipe"
					]
				}
			}
		},
		{
			"displayName": "Keep User Data",
			"name": "keepUserData",
			"type": "boolean",
			"default": false,
			"routing": {
				"send": {
					"property": "keepUserData",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Managed Devices Managed Device Wipe"
					]
				}
			}
		},
		{
			"displayName": "Mac Os Unlock Code",
			"name": "macOsUnlockCode",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "macOsUnlockCode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Managed Devices Managed Device Wipe"
					]
				}
			}
		},
		{
			"displayName": "Persist Esim Data Plan",
			"name": "persistEsimDataPlan",
			"type": "boolean",
			"default": false,
			"routing": {
				"send": {
					"property": "persistEsimDataPlan",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Managed Devices Managed Device Wipe"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/messages/{message-id}/attachments/microsoft.graph.createUploadSession",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Messages Message Attachments Create Upload Session"
					]
				}
			}
		},
		{
			"displayName": "Attachment Item",
			"name": "AttachmentItem",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "AttachmentItem",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Messages Message Attachments Create Upload Session"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/messages/{message-id}/microsoft.graph.copy",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Messages Message Copy"
					]
				}
			}
		},
		{
			"displayName": "Destination ID",
			"name": "DestinationId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "DestinationId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Messages Message Copy"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/messages/{message-id}/microsoft.graph.createForward",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Messages Message Create Forward"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "Comment",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "Comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Messages Message Create Forward"
					]
				}
			}
		},
		{
			"displayName": "Message",
			"name": "Message",
			"type": "string",
			"default": {
				"categories": [
					null
				]
			},
			"routing": {
				"send": {
					"property": "Message",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Messages Message Create Forward"
					]
				}
			}
		},
		{
			"displayName": "To Recipients",
			"name": "ToRecipients",
			"type": "json",
			"default": "[\n  {\n    \"emailAddress\": {}\n  }\n]",
			"routing": {
				"send": {
					"property": "ToRecipients",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Messages Message Create Forward"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/messages/{message-id}/microsoft.graph.createReply",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Messages Message Create Reply"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "Comment",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "Comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Messages Message Create Reply"
					]
				}
			}
		},
		{
			"displayName": "Message",
			"name": "Message",
			"type": "string",
			"default": {
				"categories": [
					null
				]
			},
			"routing": {
				"send": {
					"property": "Message",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Messages Message Create Reply"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/messages/{message-id}/microsoft.graph.createReplyAll",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Messages Message Create Reply All"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "Comment",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "Comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Messages Message Create Reply All"
					]
				}
			}
		},
		{
			"displayName": "Message",
			"name": "Message",
			"type": "string",
			"default": {
				"categories": [
					null
				]
			},
			"routing": {
				"send": {
					"property": "Message",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Messages Message Create Reply All"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/messages/{message-id}/microsoft.graph.forward",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Messages Message Forward"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "Comment",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "Comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Messages Message Forward"
					]
				}
			}
		},
		{
			"displayName": "Message",
			"name": "Message",
			"type": "string",
			"default": {
				"categories": [
					null
				]
			},
			"routing": {
				"send": {
					"property": "Message",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Messages Message Forward"
					]
				}
			}
		},
		{
			"displayName": "To Recipients",
			"name": "ToRecipients",
			"type": "json",
			"default": "[\n  {\n    \"emailAddress\": {}\n  }\n]",
			"routing": {
				"send": {
					"property": "ToRecipients",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Messages Message Forward"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/messages/{message-id}/microsoft.graph.move",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Messages Message Move"
					]
				}
			}
		},
		{
			"displayName": "Destination ID",
			"name": "DestinationId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "DestinationId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Messages Message Move"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/messages/{message-id}/microsoft.graph.reply",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Messages Message Reply"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "Comment",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "Comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Messages Message Reply"
					]
				}
			}
		},
		{
			"displayName": "Message",
			"name": "Message",
			"type": "string",
			"default": {
				"categories": [
					null
				]
			},
			"routing": {
				"send": {
					"property": "Message",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Messages Message Reply"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/messages/{message-id}/microsoft.graph.replyAll",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Messages Message Reply All"
					]
				}
			}
		},
		{
			"displayName": "Comment",
			"name": "Comment",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "Comment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Messages Message Reply All"
					]
				}
			}
		},
		{
			"displayName": "Message",
			"name": "Message",
			"type": "string",
			"default": {
				"categories": [
					null
				]
			},
			"routing": {
				"send": {
					"property": "Message",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Messages Message Reply All"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/messages/{message-id}/microsoft.graph.send",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Messages Message Send"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/microsoft.graph.assignLicense",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Assign License"
					]
				}
			}
		},
		{
			"displayName": "Add Licenses",
			"name": "addLicenses",
			"type": "json",
			"default": "[\n  {\n    \"disabledPlans\": [\n      null\n    ]\n  }\n]",
			"routing": {
				"send": {
					"property": "addLicenses",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Assign License"
					]
				}
			}
		},
		{
			"displayName": "Remove Licenses",
			"name": "removeLicenses",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "removeLicenses",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Assign License"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/microsoft.graph.changePassword",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Change Password"
					]
				}
			}
		},
		{
			"displayName": "Current Password",
			"name": "currentPassword",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "currentPassword",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Change Password"
					]
				}
			}
		},
		{
			"displayName": "New Password",
			"name": "newPassword",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "newPassword",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Change Password"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/microsoft.graph.checkMemberGroups",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Check Member Groups"
					]
				}
			}
		},
		{
			"displayName": "Group Ids",
			"name": "groupIds",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "groupIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Check Member Groups"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/microsoft.graph.checkMemberObjects",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Check Member Objects"
					]
				}
			}
		},
		{
			"displayName": "Ids",
			"name": "ids",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "ids",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Check Member Objects"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/microsoft.graph.exportPersonalData",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Export Personal Data"
					]
				}
			}
		},
		{
			"displayName": "Storage Location",
			"name": "storageLocation",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "storageLocation",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Export Personal Data"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/microsoft.graph.findMeetingTimes",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Find Meeting Times"
					]
				}
			}
		},
		{
			"displayName": "Attendees",
			"name": "attendees",
			"type": "json",
			"default": "[\n  {\n    \"@odata.type\": \"#microsoft.graph.attendeeBase\",\n    \"emailAddress\": {}\n  }\n]",
			"routing": {
				"send": {
					"property": "attendees",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Find Meeting Times"
					]
				}
			}
		},
		{
			"displayName": "Is Organizer Optional",
			"name": "isOrganizerOptional",
			"type": "boolean",
			"default": false,
			"routing": {
				"send": {
					"property": "isOrganizerOptional",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Find Meeting Times"
					]
				}
			}
		},
		{
			"displayName": "Location Constraint",
			"name": "locationConstraint",
			"type": "json",
			"default": "{\n  \"locations\": [\n    {\n      \"@odata.type\": \"#microsoft.graph.locationConstraintItem\",\n      \"address\": {},\n      \"coordinates\": {}\n    }\n  ]\n}",
			"routing": {
				"send": {
					"property": "locationConstraint",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Find Meeting Times"
					]
				}
			}
		},
		{
			"displayName": "Max Candidates",
			"name": "maxCandidates",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "maxCandidates",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Find Meeting Times"
					]
				}
			}
		},
		{
			"displayName": "Meeting Duration",
			"name": "meetingDuration",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "meetingDuration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Find Meeting Times"
					]
				}
			}
		},
		{
			"displayName": "Minimum Attendee Percentage",
			"name": "minimumAttendeePercentage",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "minimumAttendeePercentage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Find Meeting Times"
					]
				}
			}
		},
		{
			"displayName": "Return Suggestion Reasons",
			"name": "returnSuggestionReasons",
			"type": "boolean",
			"default": false,
			"routing": {
				"send": {
					"property": "returnSuggestionReasons",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Find Meeting Times"
					]
				}
			}
		},
		{
			"displayName": "Time Constraint",
			"name": "timeConstraint",
			"type": "json",
			"default": "{\n  \"timeSlots\": [\n    {\n      \"end\": {},\n      \"start\": {}\n    }\n  ]\n}",
			"routing": {
				"send": {
					"property": "timeConstraint",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Find Meeting Times"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/microsoft.graph.getMailTips",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Get Mail Tips"
					]
				}
			}
		},
		{
			"displayName": "Email Addresses",
			"name": "EmailAddresses",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "EmailAddresses",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Get Mail Tips"
					]
				}
			}
		},
		{
			"displayName": "Mail Tips Options",
			"name": "MailTipsOptions",
			"type": "options",
			"default": "automaticReplies",
			"options": [
				{
					"name": "Automatic Replies",
					"value": "automaticReplies"
				},
				{
					"name": "Mailbox Full Status",
					"value": "mailboxFullStatus"
				},
				{
					"name": "Custom Mail Tip",
					"value": "customMailTip"
				},
				{
					"name": "External Member Count",
					"value": "externalMemberCount"
				},
				{
					"name": "Total Member Count",
					"value": "totalMemberCount"
				},
				{
					"name": "Max Message Size",
					"value": "maxMessageSize"
				},
				{
					"name": "Delivery Restriction",
					"value": "deliveryRestriction"
				},
				{
					"name": "Moderation Status",
					"value": "moderationStatus"
				},
				{
					"name": "Recipient Scope",
					"value": "recipientScope"
				},
				{
					"name": "Recipient Suggestions",
					"value": "recipientSuggestions"
				}
			],
			"routing": {
				"send": {
					"property": "MailTipsOptions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Get Mail Tips"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/microsoft.graph.getMemberGroups",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Get Member Groups"
					]
				}
			}
		},
		{
			"displayName": "Security Enabled Only",
			"name": "securityEnabledOnly",
			"type": "boolean",
			"default": false,
			"routing": {
				"send": {
					"property": "securityEnabledOnly",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Get Member Groups"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/microsoft.graph.getMemberObjects",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Get Member Objects"
					]
				}
			}
		},
		{
			"displayName": "Security Enabled Only",
			"name": "securityEnabledOnly",
			"type": "boolean",
			"default": false,
			"routing": {
				"send": {
					"property": "securityEnabledOnly",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Get Member Objects"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/microsoft.graph.removeAllDevicesFromManagement",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Remove All Devices From Management"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/microsoft.graph.reprocessLicenseAssignment",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Reprocess License Assignment"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/microsoft.graph.restore",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Restore"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/microsoft.graph.revokeSignInSessions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Revoke Sign In Sessions"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/microsoft.graph.sendMail",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Send Mail"
					]
				}
			}
		},
		{
			"displayName": "Message",
			"name": "Message",
			"type": "string",
			"default": {
				"categories": [
					null
				]
			},
			"routing": {
				"send": {
					"property": "Message",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Send Mail"
					]
				}
			}
		},
		{
			"displayName": "Save To Sent Items",
			"name": "SaveToSentItems",
			"type": "boolean",
			"default": false,
			"routing": {
				"send": {
					"property": "SaveToSentItems",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Send Mail"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/microsoft.graph.translateExchangeIds",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Translate Exchange Ids"
					]
				}
			}
		},
		{
			"displayName": "Input Ids",
			"name": "InputIds",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "InputIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Translate Exchange Ids"
					]
				}
			}
		},
		{
			"displayName": "Source ID Type",
			"name": "SourceIdType",
			"type": "options",
			"default": "entryId",
			"options": [
				{
					"name": "Entry ID",
					"value": "entryId"
				},
				{
					"name": "Ews ID",
					"value": "ewsId"
				},
				{
					"name": "Immutable Entry ID",
					"value": "immutableEntryId"
				},
				{
					"name": "Rest ID",
					"value": "restId"
				},
				{
					"name": "Rest Immutable Entry ID",
					"value": "restImmutableEntryId"
				}
			],
			"routing": {
				"send": {
					"property": "SourceIdType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Translate Exchange Ids"
					]
				}
			}
		},
		{
			"displayName": "Target ID Type",
			"name": "TargetIdType",
			"type": "options",
			"default": "entryId",
			"options": [
				{
					"name": "Entry ID",
					"value": "entryId"
				},
				{
					"name": "Ews ID",
					"value": "ewsId"
				},
				{
					"name": "Immutable Entry ID",
					"value": "immutableEntryId"
				},
				{
					"name": "Rest ID",
					"value": "restId"
				},
				{
					"name": "Rest Immutable Entry ID",
					"value": "restImmutableEntryId"
				}
			],
			"routing": {
				"send": {
					"property": "TargetIdType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Translate Exchange Ids"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/microsoft.graph.wipeManagedAppRegistrationsByDeviceTag",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Wipe Managed App Registrations By Device Tag"
					]
				}
			}
		},
		{
			"displayName": "Device Tag",
			"name": "deviceTag",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "deviceTag",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Wipe Managed App Registrations By Device Tag"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/onenote/notebooks/microsoft.graph.getNotebookFromWebUrl",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Onenote Notebooks Get Notebook From Web URL"
					]
				}
			}
		},
		{
			"displayName": "Web URL",
			"name": "webUrl",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "webUrl",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Onenote Notebooks Get Notebook From Web URL"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/onenote/notebooks/{notebook-id}/microsoft.graph.copyNotebook",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Onenote Notebooks Notebook Copy Notebook"
					]
				}
			}
		},
		{
			"displayName": "Group ID",
			"name": "groupId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "groupId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Onenote Notebooks Notebook Copy Notebook"
					]
				}
			}
		},
		{
			"displayName": "Notebook Folder",
			"name": "notebookFolder",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "notebookFolder",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Onenote Notebooks Notebook Copy Notebook"
					]
				}
			}
		},
		{
			"displayName": "Rename As",
			"name": "renameAs",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "renameAs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Onenote Notebooks Notebook Copy Notebook"
					]
				}
			}
		},
		{
			"displayName": "Site Collection ID",
			"name": "siteCollectionId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "siteCollectionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Onenote Notebooks Notebook Copy Notebook"
					]
				}
			}
		},
		{
			"displayName": "Site ID",
			"name": "siteId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "siteId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Onenote Notebooks Notebook Copy Notebook"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/onenote/notebooks/{notebook-id}/sectionGroups/{sectionGroup-id}/sections/{onenoteSection-id}/microsoft.graph.copyToNotebook",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Onenote Notebooks Notebook Section Groups Section Group Sections Onenote Section Copy To Notebook"
					]
				}
			}
		},
		{
			"displayName": "Group ID",
			"name": "groupId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "groupId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Onenote Notebooks Notebook Section Groups Section Group Sections Onenote Section Copy To Notebook"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Onenote Notebooks Notebook Section Groups Section Group Sections Onenote Section Copy To Notebook"
					]
				}
			}
		},
		{
			"displayName": "Rename As",
			"name": "renameAs",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "renameAs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Onenote Notebooks Notebook Section Groups Section Group Sections Onenote Section Copy To Notebook"
					]
				}
			}
		},
		{
			"displayName": "Site Collection ID",
			"name": "siteCollectionId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "siteCollectionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Onenote Notebooks Notebook Section Groups Section Group Sections Onenote Section Copy To Notebook"
					]
				}
			}
		},
		{
			"displayName": "Site ID",
			"name": "siteId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "siteId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Onenote Notebooks Notebook Section Groups Section Group Sections Onenote Section Copy To Notebook"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/onenote/notebooks/{notebook-id}/sectionGroups/{sectionGroup-id}/sections/{onenoteSection-id}/microsoft.graph.copyToSectionGroup",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Onenote Notebooks Notebook Section Groups Section Group Sections Onenote Section Copy To Section Group"
					]
				}
			}
		},
		{
			"displayName": "Group ID",
			"name": "groupId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "groupId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Onenote Notebooks Notebook Section Groups Section Group Sections Onenote Section Copy To Section Group"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Onenote Notebooks Notebook Section Groups Section Group Sections Onenote Section Copy To Section Group"
					]
				}
			}
		},
		{
			"displayName": "Rename As",
			"name": "renameAs",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "renameAs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Onenote Notebooks Notebook Section Groups Section Group Sections Onenote Section Copy To Section Group"
					]
				}
			}
		},
		{
			"displayName": "Site Collection ID",
			"name": "siteCollectionId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "siteCollectionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Onenote Notebooks Notebook Section Groups Section Group Sections Onenote Section Copy To Section Group"
					]
				}
			}
		},
		{
			"displayName": "Site ID",
			"name": "siteId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "siteId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Onenote Notebooks Notebook Section Groups Section Group Sections Onenote Section Copy To Section Group"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/onenote/notebooks/{notebook-id}/sectionGroups/{sectionGroup-id}/sections/{onenoteSection-id}/pages/{onenotePage-id}/microsoft.graph.copyToSection",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Onenote Notebooks Notebook Section Groups Section Group Sections Onenote Section Pages Onenote Page Copy To Section"
					]
				}
			}
		},
		{
			"displayName": "Group ID",
			"name": "groupId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "groupId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Onenote Notebooks Notebook Section Groups Section Group Sections Onenote Section Pages Onenote Page Copy To Section"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Onenote Notebooks Notebook Section Groups Section Group Sections Onenote Section Pages Onenote Page Copy To Section"
					]
				}
			}
		},
		{
			"displayName": "Site Collection ID",
			"name": "siteCollectionId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "siteCollectionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Onenote Notebooks Notebook Section Groups Section Group Sections Onenote Section Pages Onenote Page Copy To Section"
					]
				}
			}
		},
		{
			"displayName": "Site ID",
			"name": "siteId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "siteId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Onenote Notebooks Notebook Section Groups Section Group Sections Onenote Section Pages Onenote Page Copy To Section"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/onenote/notebooks/{notebook-id}/sectionGroups/{sectionGroup-id}/sections/{onenoteSection-id}/pages/{onenotePage-id}/microsoft.graph.onenotePatchContent",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Onenote Notebooks Notebook Section Groups Section Group Sections Onenote Section Pages Onenote Page Onenote Patch Content"
					]
				}
			}
		},
		{
			"displayName": "Commands",
			"name": "commands",
			"type": "json",
			"default": "[\n  {}\n]",
			"routing": {
				"send": {
					"property": "commands",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Onenote Notebooks Notebook Section Groups Section Group Sections Onenote Section Pages Onenote Page Onenote Patch Content"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/onenote/notebooks/{notebook-id}/sections/{onenoteSection-id}/microsoft.graph.copyToNotebook",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Onenote Notebooks Notebook Sections Onenote Section Copy To Notebook"
					]
				}
			}
		},
		{
			"displayName": "Group ID",
			"name": "groupId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "groupId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Onenote Notebooks Notebook Sections Onenote Section Copy To Notebook"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Onenote Notebooks Notebook Sections Onenote Section Copy To Notebook"
					]
				}
			}
		},
		{
			"displayName": "Rename As",
			"name": "renameAs",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "renameAs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Onenote Notebooks Notebook Sections Onenote Section Copy To Notebook"
					]
				}
			}
		},
		{
			"displayName": "Site Collection ID",
			"name": "siteCollectionId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "siteCollectionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Onenote Notebooks Notebook Sections Onenote Section Copy To Notebook"
					]
				}
			}
		},
		{
			"displayName": "Site ID",
			"name": "siteId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "siteId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Onenote Notebooks Notebook Sections Onenote Section Copy To Notebook"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/onenote/notebooks/{notebook-id}/sections/{onenoteSection-id}/microsoft.graph.copyToSectionGroup",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Onenote Notebooks Notebook Sections Onenote Section Copy To Section Group"
					]
				}
			}
		},
		{
			"displayName": "Group ID",
			"name": "groupId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "groupId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Onenote Notebooks Notebook Sections Onenote Section Copy To Section Group"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Onenote Notebooks Notebook Sections Onenote Section Copy To Section Group"
					]
				}
			}
		},
		{
			"displayName": "Rename As",
			"name": "renameAs",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "renameAs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Onenote Notebooks Notebook Sections Onenote Section Copy To Section Group"
					]
				}
			}
		},
		{
			"displayName": "Site Collection ID",
			"name": "siteCollectionId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "siteCollectionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Onenote Notebooks Notebook Sections Onenote Section Copy To Section Group"
					]
				}
			}
		},
		{
			"displayName": "Site ID",
			"name": "siteId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "siteId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Onenote Notebooks Notebook Sections Onenote Section Copy To Section Group"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/onenote/notebooks/{notebook-id}/sections/{onenoteSection-id}/pages/{onenotePage-id}/microsoft.graph.copyToSection",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Onenote Notebooks Notebook Sections Onenote Section Pages Onenote Page Copy To Section"
					]
				}
			}
		},
		{
			"displayName": "Group ID",
			"name": "groupId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "groupId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Onenote Notebooks Notebook Sections Onenote Section Pages Onenote Page Copy To Section"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Onenote Notebooks Notebook Sections Onenote Section Pages Onenote Page Copy To Section"
					]
				}
			}
		},
		{
			"displayName": "Site Collection ID",
			"name": "siteCollectionId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "siteCollectionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Onenote Notebooks Notebook Sections Onenote Section Pages Onenote Page Copy To Section"
					]
				}
			}
		},
		{
			"displayName": "Site ID",
			"name": "siteId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "siteId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Onenote Notebooks Notebook Sections Onenote Section Pages Onenote Page Copy To Section"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/onenote/notebooks/{notebook-id}/sections/{onenoteSection-id}/pages/{onenotePage-id}/microsoft.graph.onenotePatchContent",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Onenote Notebooks Notebook Sections Onenote Section Pages Onenote Page Onenote Patch Content"
					]
				}
			}
		},
		{
			"displayName": "Commands",
			"name": "commands",
			"type": "json",
			"default": "[\n  {}\n]",
			"routing": {
				"send": {
					"property": "commands",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Onenote Notebooks Notebook Sections Onenote Section Pages Onenote Page Onenote Patch Content"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/onenote/pages/{onenotePage-id}/microsoft.graph.copyToSection",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Onenote Pages Onenote Page Copy To Section"
					]
				}
			}
		},
		{
			"displayName": "Group ID",
			"name": "groupId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "groupId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Onenote Pages Onenote Page Copy To Section"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Onenote Pages Onenote Page Copy To Section"
					]
				}
			}
		},
		{
			"displayName": "Site Collection ID",
			"name": "siteCollectionId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "siteCollectionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Onenote Pages Onenote Page Copy To Section"
					]
				}
			}
		},
		{
			"displayName": "Site ID",
			"name": "siteId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "siteId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Onenote Pages Onenote Page Copy To Section"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/onenote/pages/{onenotePage-id}/microsoft.graph.onenotePatchContent",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Onenote Pages Onenote Page Onenote Patch Content"
					]
				}
			}
		},
		{
			"displayName": "Commands",
			"name": "commands",
			"type": "json",
			"default": "[\n  {}\n]",
			"routing": {
				"send": {
					"property": "commands",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Onenote Pages Onenote Page Onenote Patch Content"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/onenote/sectionGroups/{sectionGroup-id}/sections/{onenoteSection-id}/microsoft.graph.copyToNotebook",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Onenote Section Groups Section Group Sections Onenote Section Copy To Notebook"
					]
				}
			}
		},
		{
			"displayName": "Group ID",
			"name": "groupId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "groupId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Onenote Section Groups Section Group Sections Onenote Section Copy To Notebook"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Onenote Section Groups Section Group Sections Onenote Section Copy To Notebook"
					]
				}
			}
		},
		{
			"displayName": "Rename As",
			"name": "renameAs",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "renameAs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Onenote Section Groups Section Group Sections Onenote Section Copy To Notebook"
					]
				}
			}
		},
		{
			"displayName": "Site Collection ID",
			"name": "siteCollectionId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "siteCollectionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Onenote Section Groups Section Group Sections Onenote Section Copy To Notebook"
					]
				}
			}
		},
		{
			"displayName": "Site ID",
			"name": "siteId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "siteId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Onenote Section Groups Section Group Sections Onenote Section Copy To Notebook"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/onenote/sectionGroups/{sectionGroup-id}/sections/{onenoteSection-id}/microsoft.graph.copyToSectionGroup",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Onenote Section Groups Section Group Sections Onenote Section Copy To Section Group"
					]
				}
			}
		},
		{
			"displayName": "Group ID",
			"name": "groupId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "groupId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Onenote Section Groups Section Group Sections Onenote Section Copy To Section Group"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Onenote Section Groups Section Group Sections Onenote Section Copy To Section Group"
					]
				}
			}
		},
		{
			"displayName": "Rename As",
			"name": "renameAs",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "renameAs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Onenote Section Groups Section Group Sections Onenote Section Copy To Section Group"
					]
				}
			}
		},
		{
			"displayName": "Site Collection ID",
			"name": "siteCollectionId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "siteCollectionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Onenote Section Groups Section Group Sections Onenote Section Copy To Section Group"
					]
				}
			}
		},
		{
			"displayName": "Site ID",
			"name": "siteId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "siteId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Onenote Section Groups Section Group Sections Onenote Section Copy To Section Group"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/onenote/sectionGroups/{sectionGroup-id}/sections/{onenoteSection-id}/pages/{onenotePage-id}/microsoft.graph.copyToSection",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Onenote Section Groups Section Group Sections Onenote Section Pages Onenote Page Copy To Section"
					]
				}
			}
		},
		{
			"displayName": "Group ID",
			"name": "groupId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "groupId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Onenote Section Groups Section Group Sections Onenote Section Pages Onenote Page Copy To Section"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Onenote Section Groups Section Group Sections Onenote Section Pages Onenote Page Copy To Section"
					]
				}
			}
		},
		{
			"displayName": "Site Collection ID",
			"name": "siteCollectionId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "siteCollectionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Onenote Section Groups Section Group Sections Onenote Section Pages Onenote Page Copy To Section"
					]
				}
			}
		},
		{
			"displayName": "Site ID",
			"name": "siteId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "siteId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Onenote Section Groups Section Group Sections Onenote Section Pages Onenote Page Copy To Section"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/onenote/sectionGroups/{sectionGroup-id}/sections/{onenoteSection-id}/pages/{onenotePage-id}/microsoft.graph.onenotePatchContent",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Onenote Section Groups Section Group Sections Onenote Section Pages Onenote Page Onenote Patch Content"
					]
				}
			}
		},
		{
			"displayName": "Commands",
			"name": "commands",
			"type": "json",
			"default": "[\n  {}\n]",
			"routing": {
				"send": {
					"property": "commands",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Onenote Section Groups Section Group Sections Onenote Section Pages Onenote Page Onenote Patch Content"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/onenote/sections/{onenoteSection-id}/microsoft.graph.copyToNotebook",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Onenote Sections Onenote Section Copy To Notebook"
					]
				}
			}
		},
		{
			"displayName": "Group ID",
			"name": "groupId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "groupId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Onenote Sections Onenote Section Copy To Notebook"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Onenote Sections Onenote Section Copy To Notebook"
					]
				}
			}
		},
		{
			"displayName": "Rename As",
			"name": "renameAs",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "renameAs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Onenote Sections Onenote Section Copy To Notebook"
					]
				}
			}
		},
		{
			"displayName": "Site Collection ID",
			"name": "siteCollectionId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "siteCollectionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Onenote Sections Onenote Section Copy To Notebook"
					]
				}
			}
		},
		{
			"displayName": "Site ID",
			"name": "siteId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "siteId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Onenote Sections Onenote Section Copy To Notebook"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/onenote/sections/{onenoteSection-id}/microsoft.graph.copyToSectionGroup",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Onenote Sections Onenote Section Copy To Section Group"
					]
				}
			}
		},
		{
			"displayName": "Group ID",
			"name": "groupId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "groupId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Onenote Sections Onenote Section Copy To Section Group"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Onenote Sections Onenote Section Copy To Section Group"
					]
				}
			}
		},
		{
			"displayName": "Rename As",
			"name": "renameAs",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "renameAs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Onenote Sections Onenote Section Copy To Section Group"
					]
				}
			}
		},
		{
			"displayName": "Site Collection ID",
			"name": "siteCollectionId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "siteCollectionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Onenote Sections Onenote Section Copy To Section Group"
					]
				}
			}
		},
		{
			"displayName": "Site ID",
			"name": "siteId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "siteId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Onenote Sections Onenote Section Copy To Section Group"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/onenote/sections/{onenoteSection-id}/pages/{onenotePage-id}/microsoft.graph.copyToSection",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Onenote Sections Onenote Section Pages Onenote Page Copy To Section"
					]
				}
			}
		},
		{
			"displayName": "Group ID",
			"name": "groupId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "groupId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Onenote Sections Onenote Section Pages Onenote Page Copy To Section"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Onenote Sections Onenote Section Pages Onenote Page Copy To Section"
					]
				}
			}
		},
		{
			"displayName": "Site Collection ID",
			"name": "siteCollectionId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "siteCollectionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Onenote Sections Onenote Section Pages Onenote Page Copy To Section"
					]
				}
			}
		},
		{
			"displayName": "Site ID",
			"name": "siteId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "siteId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Onenote Sections Onenote Section Pages Onenote Page Copy To Section"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/onenote/sections/{onenoteSection-id}/pages/{onenotePage-id}/microsoft.graph.onenotePatchContent",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Onenote Sections Onenote Section Pages Onenote Page Onenote Patch Content"
					]
				}
			}
		},
		{
			"displayName": "Commands",
			"name": "commands",
			"type": "json",
			"default": "[\n  {}\n]",
			"routing": {
				"send": {
					"property": "commands",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Onenote Sections Onenote Section Pages Onenote Page Onenote Patch Content"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/onlineMeetings/microsoft.graph.createOrGet",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Online Meetings Create Or Get"
					]
				}
			}
		},
		{
			"displayName": "Chat Info",
			"name": "chatInfo",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "chatInfo",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Online Meetings Create Or Get"
					]
				}
			}
		},
		{
			"displayName": "End Date Time",
			"name": "endDateTime",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "endDateTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Online Meetings Create Or Get"
					]
				}
			}
		},
		{
			"displayName": "External ID",
			"name": "externalId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "externalId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Online Meetings Create Or Get"
					]
				}
			}
		},
		{
			"displayName": "Participants",
			"name": "participants",
			"type": "json",
			"default": "{\n  \"attendees\": [\n    {\n      \"identity\": {\n        \"application\": {},\n        \"device\": {},\n        \"user\": {}\n      }\n    }\n  ],\n  \"organizer\": {}\n}",
			"routing": {
				"send": {
					"property": "participants",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Online Meetings Create Or Get"
					]
				}
			}
		},
		{
			"displayName": "Start Date Time",
			"name": "startDateTime",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "startDateTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Online Meetings Create Or Get"
					]
				}
			}
		},
		{
			"displayName": "Subject",
			"name": "subject",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "subject",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Online Meetings Create Or Get"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/presence/microsoft.graph.clearPresence",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Presence Clear Presence"
					]
				}
			}
		},
		{
			"displayName": "Session ID",
			"name": "sessionId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "sessionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Presence Clear Presence"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/presence/microsoft.graph.clearUserPreferredPresence",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Presence Clear User Preferred Presence"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/presence/microsoft.graph.setPresence",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Presence Set Presence"
					]
				}
			}
		},
		{
			"displayName": "Activity",
			"name": "activity",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "activity",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Presence Set Presence"
					]
				}
			}
		},
		{
			"displayName": "Availability",
			"name": "availability",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "availability",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Presence Set Presence"
					]
				}
			}
		},
		{
			"displayName": "Expiration Duration",
			"name": "expirationDuration",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "expirationDuration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Presence Set Presence"
					]
				}
			}
		},
		{
			"displayName": "Session ID",
			"name": "sessionId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "sessionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Presence Set Presence"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/presence/microsoft.graph.setUserPreferredPresence",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Presence Set User Preferred Presence"
					]
				}
			}
		},
		{
			"displayName": "Activity",
			"name": "activity",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "activity",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Presence Set User Preferred Presence"
					]
				}
			}
		},
		{
			"displayName": "Availability",
			"name": "availability",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "availability",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Presence Set User Preferred Presence"
					]
				}
			}
		},
		{
			"displayName": "Expiration Duration",
			"name": "expirationDuration",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "expirationDuration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Presence Set User Preferred Presence"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/teamwork/microsoft.graph.sendActivityNotification",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Teamwork Send Activity Notification"
					]
				}
			}
		},
		{
			"displayName": "Activity Type",
			"name": "activityType",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "activityType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Teamwork Send Activity Notification"
					]
				}
			}
		},
		{
			"displayName": "Chain ID",
			"name": "chainId",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "chainId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Teamwork Send Activity Notification"
					]
				}
			}
		},
		{
			"displayName": "Preview Text",
			"name": "previewText",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "previewText",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Teamwork Send Activity Notification"
					]
				}
			}
		},
		{
			"displayName": "Template Parameters",
			"name": "templateParameters",
			"type": "json",
			"default": "[\n  {}\n]",
			"routing": {
				"send": {
					"property": "templateParameters",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Teamwork Send Activity Notification"
					]
				}
			}
		},
		{
			"displayName": "Topic",
			"name": "topic",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "topic",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Teamwork Send Activity Notification"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{user-id}/todo/lists/{todoTaskList-id}/tasks/{todoTask-id}/attachments/microsoft.graph.createUploadSession",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Todo Lists Todo Task List Tasks Todo Task Attachments Create Upload Session"
					]
				}
			}
		},
		{
			"displayName": "Attachment Info",
			"name": "attachmentInfo",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "attachmentInfo",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users Actions"
					],
					"operation": [
						"Users User Todo Lists Todo Task List Tasks Todo Task Attachments Create Upload Session"
					]
				}
			}
		},
];
