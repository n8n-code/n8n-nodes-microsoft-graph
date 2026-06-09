import type { INodeProperties } from 'n8n-workflow';

export const privacyFunctionsDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Privacy Functions"
					]
				}
			},
			"options": [
				{
					"name": "Privacy Subject Rights Requests Subject Rights Request Get Final Attachment",
					"value": "Privacy Subject Rights Requests Subject Rights Request Get Final Attachment",
					"action": "Invoke function getFinalAttachment",
					"description": "Invoke function getFinalAttachment",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/privacy/subjectRightsRequests/{{$parameter[\"subjectRightsRequest-id\"]}}/microsoft.graph.getFinalAttachment()"
						}
					}
				},
				{
					"name": "Privacy Subject Rights Requests Subject Rights Request Get Final Report",
					"value": "Privacy Subject Rights Requests Subject Rights Request Get Final Report",
					"action": "Invoke function getFinalReport",
					"description": "Invoke function getFinalReport",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/privacy/subjectRightsRequests/{{$parameter[\"subjectRightsRequest-id\"]}}/microsoft.graph.getFinalReport()"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /privacy/subjectRightsRequests/{subjectRightsRequest-id}/microsoft.graph.getFinalAttachment()",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Privacy Functions"
					],
					"operation": [
						"Privacy Subject Rights Requests Subject Rights Request Get Final Attachment"
					]
				}
			}
		},
		{
			"displayName": "GET /privacy/subjectRightsRequests/{subjectRightsRequest-id}/microsoft.graph.getFinalReport()",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Privacy Functions"
					],
					"operation": [
						"Privacy Subject Rights Requests Subject Rights Request Get Final Report"
					]
				}
			}
		},
];
