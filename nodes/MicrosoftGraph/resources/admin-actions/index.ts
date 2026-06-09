import type { INodeProperties } from 'n8n-workflow';

export const adminActionsDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Admin Actions"
					]
				}
			},
			"options": [
				{
					"name": "Admin Service Announcement Messages Archive",
					"value": "Admin Service Announcement Messages Archive",
					"action": "Invoke action archive",
					"description": "Archive a list of serviceUpdateMessages for the signed in user.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/admin/serviceAnnouncement/messages/microsoft.graph.archive"
						}
					}
				},
				{
					"name": "Admin Service Announcement Messages Favorite",
					"value": "Admin Service Announcement Messages Favorite",
					"action": "Invoke action favorite",
					"description": "Change the status of a list of serviceUpdateMessages to favorite for the signed in user.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/admin/serviceAnnouncement/messages/microsoft.graph.favorite"
						}
					}
				},
				{
					"name": "Admin Service Announcement Messages Mark Read",
					"value": "Admin Service Announcement Messages Mark Read",
					"action": "Invoke action markRead",
					"description": "Mark a list of serviceUpdateMessages as **read** for the signed in user.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/admin/serviceAnnouncement/messages/microsoft.graph.markRead"
						}
					}
				},
				{
					"name": "Admin Service Announcement Messages Mark Unread",
					"value": "Admin Service Announcement Messages Mark Unread",
					"action": "Invoke action markUnread",
					"description": "Mark a list of serviceUpdateMessages as **unread** for the signed in user.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/admin/serviceAnnouncement/messages/microsoft.graph.markUnread"
						}
					}
				},
				{
					"name": "Admin Service Announcement Messages Unarchive",
					"value": "Admin Service Announcement Messages Unarchive",
					"action": "Invoke action unarchive",
					"description": "Unarchive a list of serviceUpdateMessages for the signed in user.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/admin/serviceAnnouncement/messages/microsoft.graph.unarchive"
						}
					}
				},
				{
					"name": "Admin Service Announcement Messages Unfavorite",
					"value": "Admin Service Announcement Messages Unfavorite",
					"action": "Invoke action unfavorite",
					"description": "Remove the favorite status of serviceUpdateMessages for the signed in user.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/admin/serviceAnnouncement/messages/microsoft.graph.unfavorite"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /admin/serviceAnnouncement/messages/microsoft.graph.archive",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Admin Actions"
					],
					"operation": [
						"Admin Service Announcement Messages Archive"
					]
				}
			}
		},
		{
			"displayName": "Message Ids",
			"name": "messageIds",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "messageIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Admin Actions"
					],
					"operation": [
						"Admin Service Announcement Messages Archive"
					]
				}
			}
		},
		{
			"displayName": "POST /admin/serviceAnnouncement/messages/microsoft.graph.favorite",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Admin Actions"
					],
					"operation": [
						"Admin Service Announcement Messages Favorite"
					]
				}
			}
		},
		{
			"displayName": "Message Ids",
			"name": "messageIds",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "messageIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Admin Actions"
					],
					"operation": [
						"Admin Service Announcement Messages Favorite"
					]
				}
			}
		},
		{
			"displayName": "POST /admin/serviceAnnouncement/messages/microsoft.graph.markRead",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Admin Actions"
					],
					"operation": [
						"Admin Service Announcement Messages Mark Read"
					]
				}
			}
		},
		{
			"displayName": "Message Ids",
			"name": "messageIds",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "messageIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Admin Actions"
					],
					"operation": [
						"Admin Service Announcement Messages Mark Read"
					]
				}
			}
		},
		{
			"displayName": "POST /admin/serviceAnnouncement/messages/microsoft.graph.markUnread",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Admin Actions"
					],
					"operation": [
						"Admin Service Announcement Messages Mark Unread"
					]
				}
			}
		},
		{
			"displayName": "Message Ids",
			"name": "messageIds",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "messageIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Admin Actions"
					],
					"operation": [
						"Admin Service Announcement Messages Mark Unread"
					]
				}
			}
		},
		{
			"displayName": "POST /admin/serviceAnnouncement/messages/microsoft.graph.unarchive",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Admin Actions"
					],
					"operation": [
						"Admin Service Announcement Messages Unarchive"
					]
				}
			}
		},
		{
			"displayName": "Message Ids",
			"name": "messageIds",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "messageIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Admin Actions"
					],
					"operation": [
						"Admin Service Announcement Messages Unarchive"
					]
				}
			}
		},
		{
			"displayName": "POST /admin/serviceAnnouncement/messages/microsoft.graph.unfavorite",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Admin Actions"
					],
					"operation": [
						"Admin Service Announcement Messages Unfavorite"
					]
				}
			}
		},
		{
			"displayName": "Message Ids",
			"name": "messageIds",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "messageIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Admin Actions"
					],
					"operation": [
						"Admin Service Announcement Messages Unfavorite"
					]
				}
			}
		},
];
