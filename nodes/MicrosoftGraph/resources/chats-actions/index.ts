import type { INodeProperties } from 'n8n-workflow';

export const chatsActionsDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Chats Actions"
					]
				}
			},
			"options": [
				{
					"name": "Chats Chat Installed Apps Teams App Installation Upgrade",
					"value": "Chats Chat Installed Apps Teams App Installation Upgrade",
					"action": "Invoke action upgrade",
					"description": "Upgrade an app installation within a chat.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/chats/{{$parameter[\"chat-id\"]}}/installedApps/{{$parameter[\"teamsAppInstallation-id\"]}}/microsoft.graph.upgrade"
						}
					}
				},
				{
					"name": "Chats Chat Members Add",
					"value": "Chats Chat Members Add",
					"action": "Invoke action add",
					"description": "Add multiple members in a single request to a team. The response provides details about which memberships could and couldn't be created.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/chats/{{$parameter[\"chat-id\"]}}/members/microsoft.graph.add"
						}
					}
				},
				{
					"name": "Chats Chat Messages Chat Message Soft Delete",
					"value": "Chats Chat Messages Chat Message Soft Delete",
					"action": "Invoke action softDelete",
					"description": "Invoke action softDelete",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/chats/{{$parameter[\"chat-id\"]}}/messages/{{$parameter[\"chatMessage-id\"]}}/microsoft.graph.softDelete"
						}
					}
				},
				{
					"name": "Chats Chat Messages Chat Message Undo Soft Delete",
					"value": "Chats Chat Messages Chat Message Undo Soft Delete",
					"action": "Invoke action undoSoftDelete",
					"description": "Invoke action undoSoftDelete",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/chats/{{$parameter[\"chat-id\"]}}/messages/{{$parameter[\"chatMessage-id\"]}}/microsoft.graph.undoSoftDelete"
						}
					}
				},
				{
					"name": "Chats Chat Messages Chat Message Replies Chat Message Soft Delete",
					"value": "Chats Chat Messages Chat Message Replies Chat Message Soft Delete",
					"action": "Invoke action softDelete",
					"description": "Invoke action softDelete",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/chats/{{$parameter[\"chat-id\"]}}/messages/{{$parameter[\"chatMessage-id\"]}}/replies/{{$parameter[\"chatMessage-id1\"]}}/microsoft.graph.softDelete"
						}
					}
				},
				{
					"name": "Chats Chat Messages Chat Message Replies Chat Message Undo Soft Delete",
					"value": "Chats Chat Messages Chat Message Replies Chat Message Undo Soft Delete",
					"action": "Invoke action undoSoftDelete",
					"description": "Invoke action undoSoftDelete",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/chats/{{$parameter[\"chat-id\"]}}/messages/{{$parameter[\"chatMessage-id\"]}}/replies/{{$parameter[\"chatMessage-id1\"]}}/microsoft.graph.undoSoftDelete"
						}
					}
				},
				{
					"name": "Chats Chat Hide For User",
					"value": "Chats Chat Hide For User",
					"action": "Invoke action hideForUser",
					"description": "Hide a chat for a user.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/chats/{{$parameter[\"chat-id\"]}}/microsoft.graph.hideForUser"
						}
					}
				},
				{
					"name": "Chats Chat Mark Chat Read For User",
					"value": "Chats Chat Mark Chat Read For User",
					"action": "Invoke action markChatReadForUser",
					"description": "Mark a chat as read for a user.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/chats/{{$parameter[\"chat-id\"]}}/microsoft.graph.markChatReadForUser"
						}
					}
				},
				{
					"name": "Chats Chat Mark Chat Unread For User",
					"value": "Chats Chat Mark Chat Unread For User",
					"action": "Invoke action markChatUnreadForUser",
					"description": "Mark a chat as unread for a user.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/chats/{{$parameter[\"chat-id\"]}}/microsoft.graph.markChatUnreadForUser"
						}
					}
				},
				{
					"name": "Chats Chat Send Activity Notification",
					"value": "Chats Chat Send Activity Notification",
					"action": "Invoke action sendActivityNotification",
					"description": "Send an activity feed notification in scope of a chat. For more details about sending notifications and the requirements for doing so, see sending Teams activity notifications.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/chats/{{$parameter[\"chat-id\"]}}/microsoft.graph.sendActivityNotification"
						}
					}
				},
				{
					"name": "Chats Chat Unhide For User",
					"value": "Chats Chat Unhide For User",
					"action": "Invoke action unhideForUser",
					"description": "Unhide a chat for a user.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/chats/{{$parameter[\"chat-id\"]}}/microsoft.graph.unhideForUser"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /chats/{chat-id}/installedApps/{teamsAppInstallation-id}/microsoft.graph.upgrade",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Chats Actions"
					],
					"operation": [
						"Chats Chat Installed Apps Teams App Installation Upgrade"
					]
				}
			}
		},
		{
			"displayName": "POST /chats/{chat-id}/members/microsoft.graph.add",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Chats Actions"
					],
					"operation": [
						"Chats Chat Members Add"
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
						"Chats Actions"
					],
					"operation": [
						"Chats Chat Members Add"
					]
				}
			}
		},
		{
			"displayName": "POST /chats/{chat-id}/messages/{chatMessage-id}/microsoft.graph.softDelete",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Chats Actions"
					],
					"operation": [
						"Chats Chat Messages Chat Message Soft Delete"
					]
				}
			}
		},
		{
			"displayName": "POST /chats/{chat-id}/messages/{chatMessage-id}/microsoft.graph.undoSoftDelete",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Chats Actions"
					],
					"operation": [
						"Chats Chat Messages Chat Message Undo Soft Delete"
					]
				}
			}
		},
		{
			"displayName": "POST /chats/{chat-id}/messages/{chatMessage-id}/replies/{chatMessage-id1}/microsoft.graph.softDelete",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Chats Actions"
					],
					"operation": [
						"Chats Chat Messages Chat Message Replies Chat Message Soft Delete"
					]
				}
			}
		},
		{
			"displayName": "POST /chats/{chat-id}/messages/{chatMessage-id}/replies/{chatMessage-id1}/microsoft.graph.undoSoftDelete",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Chats Actions"
					],
					"operation": [
						"Chats Chat Messages Chat Message Replies Chat Message Undo Soft Delete"
					]
				}
			}
		},
		{
			"displayName": "POST /chats/{chat-id}/microsoft.graph.hideForUser",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Chats Actions"
					],
					"operation": [
						"Chats Chat Hide For User"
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
						"Chats Actions"
					],
					"operation": [
						"Chats Chat Hide For User"
					]
				}
			}
		},
		{
			"displayName": "POST /chats/{chat-id}/microsoft.graph.markChatReadForUser",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Chats Actions"
					],
					"operation": [
						"Chats Chat Mark Chat Read For User"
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
						"Chats Actions"
					],
					"operation": [
						"Chats Chat Mark Chat Read For User"
					]
				}
			}
		},
		{
			"displayName": "POST /chats/{chat-id}/microsoft.graph.markChatUnreadForUser",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Chats Actions"
					],
					"operation": [
						"Chats Chat Mark Chat Unread For User"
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
						"Chats Actions"
					],
					"operation": [
						"Chats Chat Mark Chat Unread For User"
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
						"Chats Actions"
					],
					"operation": [
						"Chats Chat Mark Chat Unread For User"
					]
				}
			}
		},
		{
			"displayName": "POST /chats/{chat-id}/microsoft.graph.sendActivityNotification",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Chats Actions"
					],
					"operation": [
						"Chats Chat Send Activity Notification"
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
						"Chats Actions"
					],
					"operation": [
						"Chats Chat Send Activity Notification"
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
						"Chats Actions"
					],
					"operation": [
						"Chats Chat Send Activity Notification"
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
						"Chats Actions"
					],
					"operation": [
						"Chats Chat Send Activity Notification"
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
						"Chats Actions"
					],
					"operation": [
						"Chats Chat Send Activity Notification"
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
						"Chats Actions"
					],
					"operation": [
						"Chats Chat Send Activity Notification"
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
						"Chats Actions"
					],
					"operation": [
						"Chats Chat Send Activity Notification"
					]
				}
			}
		},
		{
			"displayName": "POST /chats/{chat-id}/microsoft.graph.unhideForUser",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Chats Actions"
					],
					"operation": [
						"Chats Chat Unhide For User"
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
						"Chats Actions"
					],
					"operation": [
						"Chats Chat Unhide For User"
					]
				}
			}
		},
];
