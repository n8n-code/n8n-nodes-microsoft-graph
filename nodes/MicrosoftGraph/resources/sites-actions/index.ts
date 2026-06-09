import type { INodeProperties } from 'n8n-workflow';

export const sitesActionsDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Sites Actions"
					]
				}
			},
			"options": [
				{
					"name": "Sites Add",
					"value": "Sites Add",
					"action": "Invoke action add",
					"description": "Follow a user's site or multiple sites.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/sites/microsoft.graph.add"
						}
					}
				},
				{
					"name": "Sites Remove",
					"value": "Sites Remove",
					"action": "Invoke action remove",
					"description": "Unfollow a user's site or multiple sites.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/sites/microsoft.graph.remove"
						}
					}
				},
				{
					"name": "Sites Site Content Types Add Copy",
					"value": "Sites Site Content Types Add Copy",
					"action": "Invoke action addCopy",
					"description": "Add a copy of a [content type][contentType] from a [site][site] to a [list][list].",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/sites/{{$parameter[\"site-id\"]}}/contentTypes/microsoft.graph.addCopy"
						}
					}
				},
				{
					"name": "Sites Site Content Types Add Copy From Content Type Hub",
					"value": "Sites Site Content Types Add Copy From Content Type Hub",
					"action": "Invoke action addCopyFromContentTypeHub",
					"description": "Add or sync a copy of a published content type from the content type hub to a target site or a list. This method is part of the content type publishing changes to optimize the syncing of published content types to sites and lists, effectively switching from a 'push everywhere' to 'pull as needed' approach. The method allows users to pull content types directly from the content type hub to a site or list. For more information, see contentType: getCompatibleHubContentTypes and the blog post Syntex Product Updates – August 2021.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/sites/{{$parameter[\"site-id\"]}}/contentTypes/microsoft.graph.addCopyFromContentTypeHub"
						}
					}
				},
				{
					"name": "Sites Site Content Types Content Type Associate With Hub Sites",
					"value": "Sites Site Content Types Content Type Associate With Hub Sites",
					"action": "Invoke action associateWithHubSites",
					"description": "Associate a published [content type][contentType] present in a content type hub with a list of hub sites.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/sites/{{$parameter[\"site-id\"]}}/contentTypes/{{$parameter[\"contentType-id\"]}}/microsoft.graph.associateWithHubSites"
						}
					}
				},
				{
					"name": "Sites Site Content Types Content Type Copy To Default Content Location",
					"value": "Sites Site Content Types Content Type Copy To Default Content Location",
					"action": "Invoke action copyToDefaultContentLocation",
					"description": "Copy a file to a default content location in a [content type][contentType]. The file can then be added as a default file or template via a POST operation.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/sites/{{$parameter[\"site-id\"]}}/contentTypes/{{$parameter[\"contentType-id\"]}}/microsoft.graph.copyToDefaultContentLocation"
						}
					}
				},
				{
					"name": "Sites Site Content Types Content Type Publish",
					"value": "Sites Site Content Types Content Type Publish",
					"action": "Invoke action publish",
					"description": "Publishes a [contentType][] present in the content type hub site.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/sites/{{$parameter[\"site-id\"]}}/contentTypes/{{$parameter[\"contentType-id\"]}}/microsoft.graph.publish"
						}
					}
				},
				{
					"name": "Sites Site Content Types Content Type Unpublish",
					"value": "Sites Site Content Types Content Type Unpublish",
					"action": "Invoke action unpublish",
					"description": "Unpublish a [contentType][] from a content type hub site.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/sites/{{$parameter[\"site-id\"]}}/contentTypes/{{$parameter[\"contentType-id\"]}}/microsoft.graph.unpublish"
						}
					}
				},
				{
					"name": "Sites Site Lists List Content Types Add Copy",
					"value": "Sites Site Lists List Content Types Add Copy",
					"action": "Invoke action addCopy",
					"description": "Add a copy of a [content type][contentType] from a [site][site] to a [list][list].",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/sites/{{$parameter[\"site-id\"]}}/lists/{{$parameter[\"list-id\"]}}/contentTypes/microsoft.graph.addCopy"
						}
					}
				},
				{
					"name": "Sites Site Lists List Content Types Add Copy From Content Type Hub",
					"value": "Sites Site Lists List Content Types Add Copy From Content Type Hub",
					"action": "Invoke action addCopyFromContentTypeHub",
					"description": "Add or sync a copy of a published content type from the content type hub to a target site or a list. This method is part of the content type publishing changes to optimize the syncing of published content types to sites and lists, effectively switching from a 'push everywhere' to 'pull as needed' approach. The method allows users to pull content types directly from the content type hub to a site or list. For more information, see contentType: getCompatibleHubContentTypes and the blog post Syntex Product Updates – August 2021.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/sites/{{$parameter[\"site-id\"]}}/lists/{{$parameter[\"list-id\"]}}/contentTypes/microsoft.graph.addCopyFromContentTypeHub"
						}
					}
				},
				{
					"name": "Sites Site Lists List Content Types Content Type Associate With Hub Sites",
					"value": "Sites Site Lists List Content Types Content Type Associate With Hub Sites",
					"action": "Invoke action associateWithHubSites",
					"description": "Associate a published [content type][contentType] present in a content type hub with a list of hub sites.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/sites/{{$parameter[\"site-id\"]}}/lists/{{$parameter[\"list-id\"]}}/contentTypes/{{$parameter[\"contentType-id\"]}}/microsoft.graph.associateWithHubSites"
						}
					}
				},
				{
					"name": "Sites Site Lists List Content Types Content Type Copy To Default Content Location",
					"value": "Sites Site Lists List Content Types Content Type Copy To Default Content Location",
					"action": "Invoke action copyToDefaultContentLocation",
					"description": "Copy a file to a default content location in a [content type][contentType]. The file can then be added as a default file or template via a POST operation.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/sites/{{$parameter[\"site-id\"]}}/lists/{{$parameter[\"list-id\"]}}/contentTypes/{{$parameter[\"contentType-id\"]}}/microsoft.graph.copyToDefaultContentLocation"
						}
					}
				},
				{
					"name": "Sites Site Lists List Content Types Content Type Publish",
					"value": "Sites Site Lists List Content Types Content Type Publish",
					"action": "Invoke action publish",
					"description": "Publishes a [contentType][] present in the content type hub site.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/sites/{{$parameter[\"site-id\"]}}/lists/{{$parameter[\"list-id\"]}}/contentTypes/{{$parameter[\"contentType-id\"]}}/microsoft.graph.publish"
						}
					}
				},
				{
					"name": "Sites Site Lists List Content Types Content Type Unpublish",
					"value": "Sites Site Lists List Content Types Content Type Unpublish",
					"action": "Invoke action unpublish",
					"description": "Unpublish a [contentType][] from a content type hub site.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/sites/{{$parameter[\"site-id\"]}}/lists/{{$parameter[\"list-id\"]}}/contentTypes/{{$parameter[\"contentType-id\"]}}/microsoft.graph.unpublish"
						}
					}
				},
				{
					"name": "Sites Site Lists List Items List Item Document Set Versions Document Set Version Restore",
					"value": "Sites Site Lists List Items List Item Document Set Versions Document Set Version Restore",
					"action": "Invoke action restore",
					"description": "Restore a document set version.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/sites/{{$parameter[\"site-id\"]}}/lists/{{$parameter[\"list-id\"]}}/items/{{$parameter[\"listItem-id\"]}}/documentSetVersions/{{$parameter[\"documentSetVersion-id\"]}}/microsoft.graph.restore"
						}
					}
				},
				{
					"name": "Sites Site Lists List Items List Item Versions List Item Version Restore Version",
					"value": "Sites Site Lists List Items List Item Versions List Item Version Restore Version",
					"action": "Invoke action restoreVersion",
					"description": "Restore a previous version of a ListItem to be the current version. This will create a new version with the contents of the previous version, but preserves all existing versions of the item.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/sites/{{$parameter[\"site-id\"]}}/lists/{{$parameter[\"list-id\"]}}/items/{{$parameter[\"listItem-id\"]}}/versions/{{$parameter[\"listItemVersion-id\"]}}/microsoft.graph.restoreVersion"
						}
					}
				},
				{
					"name": "Sites Site Lists List Subscriptions Subscription Reauthorize",
					"value": "Sites Site Lists List Subscriptions Subscription Reauthorize",
					"action": "Invoke action reauthorize",
					"description": "Invoke action reauthorize",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/sites/{{$parameter[\"site-id\"]}}/lists/{{$parameter[\"list-id\"]}}/subscriptions/{{$parameter[\"subscription-id\"]}}/microsoft.graph.reauthorize"
						}
					}
				},
				{
					"name": "Sites Site Onenote Notebooks Get Notebook From Web Url",
					"value": "Sites Site Onenote Notebooks Get Notebook From Web Url",
					"action": "Invoke action getNotebookFromWebUrl",
					"description": "Retrieve the properties and relationships of a notebook object by using its URL path. The location can be user notebooks on Microsoft 365, group notebooks, or SharePoint site-hosted team notebooks on Microsoft 365.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/sites/{{$parameter[\"site-id\"]}}/onenote/notebooks/microsoft.graph.getNotebookFromWebUrl"
						}
					}
				},
				{
					"name": "Sites Site Onenote Notebooks Notebook Copy Notebook",
					"value": "Sites Site Onenote Notebooks Notebook Copy Notebook",
					"action": "Invoke action copyNotebook",
					"description": "For Copy operations, you follow an asynchronous calling pattern:  First call the Copy action, and then poll the operation endpoint for the result.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/sites/{{$parameter[\"site-id\"]}}/onenote/notebooks/{{$parameter[\"notebook-id\"]}}/microsoft.graph.copyNotebook"
						}
					}
				},
				{
					"name": "Sites Site Onenote Notebooks Notebook Section Groups Section Group Sections Onenote Section Copy To Notebook",
					"value": "Sites Site Onenote Notebooks Notebook Section Groups Section Group Sections Onenote Section Copy To Notebook",
					"action": "Invoke action copyToNotebook",
					"description": "For Copy operations, you follow an asynchronous calling pattern:  First call the Copy action, and then poll the operation endpoint for the result.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/sites/{{$parameter[\"site-id\"]}}/onenote/notebooks/{{$parameter[\"notebook-id\"]}}/sectionGroups/{{$parameter[\"sectionGroup-id\"]}}/sections/{{$parameter[\"onenoteSection-id\"]}}/microsoft.graph.copyToNotebook"
						}
					}
				},
				{
					"name": "Sites Site Onenote Notebooks Notebook Section Groups Section Group Sections Onenote Section Copy To Section Group",
					"value": "Sites Site Onenote Notebooks Notebook Section Groups Section Group Sections Onenote Section Copy To Section Group",
					"action": "Invoke action copyToSectionGroup",
					"description": "For Copy operations, you follow an asynchronous calling pattern:  First call the Copy action, and then poll the operation endpoint for the result.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/sites/{{$parameter[\"site-id\"]}}/onenote/notebooks/{{$parameter[\"notebook-id\"]}}/sectionGroups/{{$parameter[\"sectionGroup-id\"]}}/sections/{{$parameter[\"onenoteSection-id\"]}}/microsoft.graph.copyToSectionGroup"
						}
					}
				},
				{
					"name": "Sites Site Onenote Notebooks Notebook Section Groups Section Group Sections Onenote Section Pages Onenote Page Copy To Section",
					"value": "Sites Site Onenote Notebooks Notebook Section Groups Section Group Sections Onenote Section Pages Onenote Page Copy To Section",
					"action": "Invoke action copyToSection",
					"description": "Copy a page to a specific section. For copy operations, you follow an asynchronous calling pattern:  First call the Copy action, and then poll the operation endpoint for the result.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/sites/{{$parameter[\"site-id\"]}}/onenote/notebooks/{{$parameter[\"notebook-id\"]}}/sectionGroups/{{$parameter[\"sectionGroup-id\"]}}/sections/{{$parameter[\"onenoteSection-id\"]}}/pages/{{$parameter[\"onenotePage-id\"]}}/microsoft.graph.copyToSection"
						}
					}
				},
				{
					"name": "Sites Site Onenote Notebooks Notebook Section Groups Section Group Sections Onenote Section Pages Onenote Page Onenote Patch Content",
					"value": "Sites Site Onenote Notebooks Notebook Section Groups Section Group Sections Onenote Section Pages Onenote Page Onenote Patch Content",
					"action": "Invoke action onenotePatchContent",
					"description": "Invoke action onenotePatchContent",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/sites/{{$parameter[\"site-id\"]}}/onenote/notebooks/{{$parameter[\"notebook-id\"]}}/sectionGroups/{{$parameter[\"sectionGroup-id\"]}}/sections/{{$parameter[\"onenoteSection-id\"]}}/pages/{{$parameter[\"onenotePage-id\"]}}/microsoft.graph.onenotePatchContent"
						}
					}
				},
				{
					"name": "Sites Site Onenote Notebooks Notebook Sections Onenote Section Copy To Notebook",
					"value": "Sites Site Onenote Notebooks Notebook Sections Onenote Section Copy To Notebook",
					"action": "Invoke action copyToNotebook",
					"description": "For Copy operations, you follow an asynchronous calling pattern:  First call the Copy action, and then poll the operation endpoint for the result.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/sites/{{$parameter[\"site-id\"]}}/onenote/notebooks/{{$parameter[\"notebook-id\"]}}/sections/{{$parameter[\"onenoteSection-id\"]}}/microsoft.graph.copyToNotebook"
						}
					}
				},
				{
					"name": "Sites Site Onenote Notebooks Notebook Sections Onenote Section Copy To Section Group",
					"value": "Sites Site Onenote Notebooks Notebook Sections Onenote Section Copy To Section Group",
					"action": "Invoke action copyToSectionGroup",
					"description": "For Copy operations, you follow an asynchronous calling pattern:  First call the Copy action, and then poll the operation endpoint for the result.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/sites/{{$parameter[\"site-id\"]}}/onenote/notebooks/{{$parameter[\"notebook-id\"]}}/sections/{{$parameter[\"onenoteSection-id\"]}}/microsoft.graph.copyToSectionGroup"
						}
					}
				},
				{
					"name": "Sites Site Onenote Notebooks Notebook Sections Onenote Section Pages Onenote Page Copy To Section",
					"value": "Sites Site Onenote Notebooks Notebook Sections Onenote Section Pages Onenote Page Copy To Section",
					"action": "Invoke action copyToSection",
					"description": "Copy a page to a specific section. For copy operations, you follow an asynchronous calling pattern:  First call the Copy action, and then poll the operation endpoint for the result.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/sites/{{$parameter[\"site-id\"]}}/onenote/notebooks/{{$parameter[\"notebook-id\"]}}/sections/{{$parameter[\"onenoteSection-id\"]}}/pages/{{$parameter[\"onenotePage-id\"]}}/microsoft.graph.copyToSection"
						}
					}
				},
				{
					"name": "Sites Site Onenote Notebooks Notebook Sections Onenote Section Pages Onenote Page Onenote Patch Content",
					"value": "Sites Site Onenote Notebooks Notebook Sections Onenote Section Pages Onenote Page Onenote Patch Content",
					"action": "Invoke action onenotePatchContent",
					"description": "Invoke action onenotePatchContent",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/sites/{{$parameter[\"site-id\"]}}/onenote/notebooks/{{$parameter[\"notebook-id\"]}}/sections/{{$parameter[\"onenoteSection-id\"]}}/pages/{{$parameter[\"onenotePage-id\"]}}/microsoft.graph.onenotePatchContent"
						}
					}
				},
				{
					"name": "Sites Site Onenote Pages Onenote Page Copy To Section",
					"value": "Sites Site Onenote Pages Onenote Page Copy To Section",
					"action": "Invoke action copyToSection",
					"description": "Copy a page to a specific section. For copy operations, you follow an asynchronous calling pattern:  First call the Copy action, and then poll the operation endpoint for the result.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/sites/{{$parameter[\"site-id\"]}}/onenote/pages/{{$parameter[\"onenotePage-id\"]}}/microsoft.graph.copyToSection"
						}
					}
				},
				{
					"name": "Sites Site Onenote Pages Onenote Page Onenote Patch Content",
					"value": "Sites Site Onenote Pages Onenote Page Onenote Patch Content",
					"action": "Invoke action onenotePatchContent",
					"description": "Invoke action onenotePatchContent",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/sites/{{$parameter[\"site-id\"]}}/onenote/pages/{{$parameter[\"onenotePage-id\"]}}/microsoft.graph.onenotePatchContent"
						}
					}
				},
				{
					"name": "Sites Site Onenote Section Groups Section Group Sections Onenote Section Copy To Notebook",
					"value": "Sites Site Onenote Section Groups Section Group Sections Onenote Section Copy To Notebook",
					"action": "Invoke action copyToNotebook",
					"description": "For Copy operations, you follow an asynchronous calling pattern:  First call the Copy action, and then poll the operation endpoint for the result.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/sites/{{$parameter[\"site-id\"]}}/onenote/sectionGroups/{{$parameter[\"sectionGroup-id\"]}}/sections/{{$parameter[\"onenoteSection-id\"]}}/microsoft.graph.copyToNotebook"
						}
					}
				},
				{
					"name": "Sites Site Onenote Section Groups Section Group Sections Onenote Section Copy To Section Group",
					"value": "Sites Site Onenote Section Groups Section Group Sections Onenote Section Copy To Section Group",
					"action": "Invoke action copyToSectionGroup",
					"description": "For Copy operations, you follow an asynchronous calling pattern:  First call the Copy action, and then poll the operation endpoint for the result.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/sites/{{$parameter[\"site-id\"]}}/onenote/sectionGroups/{{$parameter[\"sectionGroup-id\"]}}/sections/{{$parameter[\"onenoteSection-id\"]}}/microsoft.graph.copyToSectionGroup"
						}
					}
				},
				{
					"name": "Sites Site Onenote Section Groups Section Group Sections Onenote Section Pages Onenote Page Copy To Section",
					"value": "Sites Site Onenote Section Groups Section Group Sections Onenote Section Pages Onenote Page Copy To Section",
					"action": "Invoke action copyToSection",
					"description": "Copy a page to a specific section. For copy operations, you follow an asynchronous calling pattern:  First call the Copy action, and then poll the operation endpoint for the result.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/sites/{{$parameter[\"site-id\"]}}/onenote/sectionGroups/{{$parameter[\"sectionGroup-id\"]}}/sections/{{$parameter[\"onenoteSection-id\"]}}/pages/{{$parameter[\"onenotePage-id\"]}}/microsoft.graph.copyToSection"
						}
					}
				},
				{
					"name": "Sites Site Onenote Section Groups Section Group Sections Onenote Section Pages Onenote Page Onenote Patch Content",
					"value": "Sites Site Onenote Section Groups Section Group Sections Onenote Section Pages Onenote Page Onenote Patch Content",
					"action": "Invoke action onenotePatchContent",
					"description": "Invoke action onenotePatchContent",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/sites/{{$parameter[\"site-id\"]}}/onenote/sectionGroups/{{$parameter[\"sectionGroup-id\"]}}/sections/{{$parameter[\"onenoteSection-id\"]}}/pages/{{$parameter[\"onenotePage-id\"]}}/microsoft.graph.onenotePatchContent"
						}
					}
				},
				{
					"name": "Sites Site Onenote Sections Onenote Section Copy To Notebook",
					"value": "Sites Site Onenote Sections Onenote Section Copy To Notebook",
					"action": "Invoke action copyToNotebook",
					"description": "For Copy operations, you follow an asynchronous calling pattern:  First call the Copy action, and then poll the operation endpoint for the result.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/sites/{{$parameter[\"site-id\"]}}/onenote/sections/{{$parameter[\"onenoteSection-id\"]}}/microsoft.graph.copyToNotebook"
						}
					}
				},
				{
					"name": "Sites Site Onenote Sections Onenote Section Copy To Section Group",
					"value": "Sites Site Onenote Sections Onenote Section Copy To Section Group",
					"action": "Invoke action copyToSectionGroup",
					"description": "For Copy operations, you follow an asynchronous calling pattern:  First call the Copy action, and then poll the operation endpoint for the result.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/sites/{{$parameter[\"site-id\"]}}/onenote/sections/{{$parameter[\"onenoteSection-id\"]}}/microsoft.graph.copyToSectionGroup"
						}
					}
				},
				{
					"name": "Sites Site Onenote Sections Onenote Section Pages Onenote Page Copy To Section",
					"value": "Sites Site Onenote Sections Onenote Section Pages Onenote Page Copy To Section",
					"action": "Invoke action copyToSection",
					"description": "Copy a page to a specific section. For copy operations, you follow an asynchronous calling pattern:  First call the Copy action, and then poll the operation endpoint for the result.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/sites/{{$parameter[\"site-id\"]}}/onenote/sections/{{$parameter[\"onenoteSection-id\"]}}/pages/{{$parameter[\"onenotePage-id\"]}}/microsoft.graph.copyToSection"
						}
					}
				},
				{
					"name": "Sites Site Onenote Sections Onenote Section Pages Onenote Page Onenote Patch Content",
					"value": "Sites Site Onenote Sections Onenote Section Pages Onenote Page Onenote Patch Content",
					"action": "Invoke action onenotePatchContent",
					"description": "Invoke action onenotePatchContent",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/sites/{{$parameter[\"site-id\"]}}/onenote/sections/{{$parameter[\"onenoteSection-id\"]}}/pages/{{$parameter[\"onenotePage-id\"]}}/microsoft.graph.onenotePatchContent"
						}
					}
				},
				{
					"name": "Sites Site Permissions Permission Grant",
					"value": "Sites Site Permissions Permission Grant",
					"action": "Invoke action grant",
					"description": "Grant users access to a link represented by a [permission][].",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/sites/{{$parameter[\"site-id\"]}}/permissions/{{$parameter[\"permission-id\"]}}/microsoft.graph.grant"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /sites/microsoft.graph.add",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Sites Actions"
					],
					"operation": [
						"Sites Add"
					]
				}
			}
		},
		{
			"displayName": "Value",
			"name": "value",
			"type": "json",
			"default": "[\n  {\n    \"@odata.type\": \"#microsoft.graph.site\",\n    \"createdBy\": {\n      \"application\": {},\n      \"device\": {},\n      \"user\": {}\n    },\n    \"createdByUser\": {\n      \"@odata.type\": \"#microsoft.graph.user\",\n      \"activities\": [\n        {\n          \"contentInfo\": {},\n          \"historyItems\": [\n            {\n              \"activity\": {}\n            }\n          ],\n          \"status\": {},\n          \"visualElements\": {\n            \"attribution\": {},\n            \"content\": {}\n          }\n        }\n      ],\n      \"agreementAcceptances\": [\n        {}\n      ],\n      \"appRoleAssignments\": [\n        {\n          \"@odata.type\": \"#microsoft.graph.appRoleAssignment\"\n        }\n      ],\n      \"assignedLicenses\": [\n        {\n          \"disabledPlans\": [\n            null\n          ]\n        }\n      ],\n      \"assignedPlans\": [\n        {}\n      ],\n      \"authentication\": {\n        \"emailMethods\": [\n          {\n            \"@odata.type\": \"#microsoft.graph.emailAuthenticationMethod\"\n          }\n        ],\n        \"fido2Methods\": [\n          {\n            \"@odata.type\": \"#microsoft.graph.fido2AuthenticationMethod\",\n            \"attestationCertificates\": [\n              null\n            ]\n          }\n        ],\n        \"methods\": [\n          {}\n        ],\n        \"microsoftAuthenticatorMethods\": [\n          {\n            \"@odata.type\": \"#microsoft.graph.microsoftAuthenticatorAuthenticationMethod\",\n            \"device\": {\n              \"@odata.type\": \"#microsoft.graph.device\",\n              \"alternativeSecurityIds\": [\n                {}\n              ],\n              \"extensions\": [\n                {}\n              ],\n              \"memberOf\": [\n                {}\n              ],\n              \"physicalIds\": [\n                null\n              ],\n              \"registeredOwners\": [\n                {}\n              ],\n              \"registeredUsers\": [\n                {}\n              ],\n              \"systemLabels\": [\n                null\n              ],\n              \"transitiveMemberOf\": [\n                {}\n              ]\n            }\n          }\n        ],\n        \"operations\": [\n          {}\n        ],\n        \"passwordMethods\": [\n          {\n            \"@odata.type\": \"#microsoft.graph.passwordAuthenticationMethod\"\n          }\n        ],\n        \"phoneMethods\": [\n          {\n            \"@odata.type\": \"#microsoft.graph.phoneAuthenticationMethod\"\n          }\n        ],\n        \"softwareOathMethods\": [\n          {\n            \"@odata.type\": \"#microsoft.graph.softwareOathAuthenticationMethod\"\n          }\n        ],\n        \"temporaryAccessPassMethods\": [\n          {\n            \"@odata.type\": \"#microsoft.graph.temporaryAccessPassAuthenticationMethod\"\n          }\n        ],\n        \"windowsHelloForBusinessMethods\": [\n          {\n            \"@odata.type\": \"#microsoft.graph.windowsHelloForBusinessAuthenticationMethod\",\n            \"device\": {}\n          }\n        ]\n      },\n      \"authorizationInfo\": {\n        \"certificateUserIds\": [\n          null\n        ]\n      },\n      \"businessPhones\": [\n        null\n      ],\n      \"calendar\": {\n        \"allowedOnlineMeetingProviders\": [\n          null\n        ],\n        \"calendarPermissions\": [\n          {\n            \"allowedRoles\": [\n              null\n            ],\n            \"emailAddress\": {},\n            \"role\": {}\n          }\n        ],\n        \"calendarView\": [\n          {\n            \"@odata.type\": \"#microsoft.graph.event\",\n            \"categories\": [\n              null\n            ],\n            \"attachments\": [\n              {}\n            ],\n            \"attendees\": [\n              {\n                \"@odata.type\": \"#microsoft.graph.attendee\",\n                \"emailAddress\": {},\n                \"proposedNewTime\": {\n                  \"end\": {},\n                  \"start\": {}\n                },\n                \"status\": {}\n              }\n            ],\n            \"body\": {},\n            \"calendar\": {},\n            \"end\": {},\n            \"extensions\": [\n              {}\n            ],\n            \"instances\": [\n              {}\n            ],\n            \"location\": {\n              \"address\": {},\n              \"coordinates\": {}\n            },\n            \"locations\": [\n              {}\n            ],\n            \"multiValueExtendedProperties\": [\n              {\n                \"value\": [\n                  null\n                ]\n              }\n            ],\n            \"onlineMeeting\": {\n              \"phones\": [\n                {}\n              ],\n              \"tollFreeNumbers\": [\n                null\n              ]\n            },\n            \"onlineMeetingProvider\": {},\n            \"organizer\": {},\n            \"recurrence\": {\n              \"pattern\": {\n                \"daysOfWeek\": [\n                  null\n                ],\n                \"firstDayOfWeek\": {}\n              },\n              \"range\": {}\n            },\n            \"responseStatus\": {},\n            \"singleValueExtendedProperties\": [\n              {}\n            ],\n            \"start\": {}\n          }\n        ],\n        \"defaultOnlineMeetingProvider\": {},\n        \"events\": [\n          {}\n        ],\n        \"multiValueExtendedProperties\": [\n          {}\n        ],\n        \"owner\": {},\n        \"singleValueExtendedProperties\": [\n          {}\n        ]\n      },\n      \"calendarGroups\": [\n        {\n          \"calendars\": [\n            {}\n          ]\n        }\n      ],\n      \"calendarView\": [\n        {}\n      ],\n      \"calendars\": [\n        {}\n      ],\n      \"chats\": [\n        {\n          \"installedApps\": [\n            {\n              \"teamsApp\": {\n                \"appDefinitions\": [\n                  {\n                    \"bot\": {},\n                    \"createdBy\": {}\n                  }\n                ]\n              },\n              \"teamsAppDefinition\": {}\n            }\n          ],\n          \"lastMessagePreview\": {\n            \"body\": {},\n            \"eventDetail\": {},\n            \"from\": {\n              \"@odata.type\": \"#microsoft.graph.chatMessageFromIdentitySet\"\n            }\n          },\n          \"members\": [\n            {\n              \"roles\": [\n                null\n              ]\n            }\n          ],\n          \"messages\": [\n            {\n              \"attachments\": [\n                {}\n              ],\n              \"body\": {},\n              \"channelIdentity\": {},\n              \"eventDetail\": {},\n              \"from\": {},\n              \"hostedContents\": [\n                {}\n              ],\n              \"mentions\": [\n                {\n                  \"mentioned\": {\n                    \"@odata.type\": \"#microsoft.graph.chatMessageMentionedIdentitySet\",\n                    \"conversation\": {\n                      \"@odata.type\": \"#microsoft.graph.teamworkConversationIdentity\"\n                    }\n                  }\n                }\n              ],\n              \"messageType\": {},\n              \"policyViolation\": {\n                \"policyTip\": {\n                  \"matchedConditionDescriptions\": [\n                    null\n                  ]\n                }\n              },\n              \"reactions\": [\n                {\n                  \"user\": {\n                    \"@odata.type\": \"#microsoft.graph.chatMessageReactionIdentitySet\"\n                  }\n                }\n              ],\n              \"replies\": [\n                {}\n              ]\n            }\n          ],\n          \"onlineMeetingInfo\": {\n            \"organizer\": {\n              \"@odata.type\": \"#microsoft.graph.teamworkUserIdentity\"\n            }\n          },\n          \"pinnedMessages\": [\n            {\n              \"message\": {}\n            }\n          ],\n          \"tabs\": [\n            {\n              \"configuration\": {},\n              \"teamsApp\": {}\n            }\n          ],\n          \"viewpoint\": {}\n        }\n      ],\n      \"contactFolders\": [\n        {\n          \"childFolders\": [\n            {}\n          ],\n          \"contacts\": [\n            {\n              \"@odata.type\": \"#microsoft.graph.contact\",\n              \"businessAddress\": {},\n              \"businessPhones\": [\n                null\n              ],\n              \"children\": [\n                null\n              ],\n              \"emailAddresses\": [\n                {}\n              ],\n              \"extensions\": [\n                {}\n              ],\n              \"homeAddress\": {},\n              \"homePhones\": [\n                null\n              ],\n              \"imAddresses\": [\n                null\n              ],\n              \"multiValueExtendedProperties\": [\n                {}\n              ],\n              \"otherAddress\": {},\n              \"photo\": {},\n              \"singleValueExtendedProperties\": [\n                {}\n              ]\n            }\n          ],\n          \"multiValueExtendedProperties\": [\n            {}\n          ],\n          \"singleValueExtendedProperties\": [\n            {}\n          ]\n        }\n      ],\n      \"contacts\": [\n        {}\n      ],\n      \"createdObjects\": [\n        {}\n      ],\n      \"deviceManagementTroubleshootingEvents\": [\n        {}\n      ],\n      \"directReports\": [\n        {}\n      ],\n      \"drive\": {\n        \"@odata.type\": \"#microsoft.graph.drive\",\n        \"bundles\": [\n          {\n            \"@odata.type\": \"#microsoft.graph.driveItem\",\n            \"analytics\": {\n              \"allTime\": {\n                \"access\": {},\n                \"activities\": [\n                  {\n                    \"access\": {},\n                    \"actor\": {},\n                    \"driveItem\": {}\n                  }\n                ],\n                \"create\": {},\n                \"delete\": {},\n                \"edit\": {},\n                \"incompleteData\": {},\n                \"move\": {}\n              },\n              \"itemActivityStats\": [\n                {}\n              ],\n              \"lastSevenDays\": {}\n            },\n            \"audio\": {},\n            \"bundle\": {\n              \"album\": {}\n            },\n            \"children\": [\n              {}\n            ],\n            \"deleted\": {},\n            \"file\": {\n              \"hashes\": {}\n            },\n            \"fileSystemInfo\": {},\n            \"folder\": {\n              \"view\": {}\n            },\n            \"image\": {},\n            \"listItem\": {\n              \"@odata.type\": \"#microsoft.graph.listItem\",\n              \"analytics\": {},\n              \"contentType\": {},\n              \"documentSetVersions\": [\n                {\n                  \"@odata.type\": \"#microsoft.graph.documentSetVersion\",\n                  \"lastModifiedBy\": {},\n                  \"publication\": {},\n                  \"fields\": {},\n                  \"createdBy\": {},\n                  \"items\": [\n                    {}\n                  ]\n                }\n              ],\n              \"driveItem\": {},\n              \"fields\": {},\n              \"sharepointIds\": {},\n              \"versions\": [\n                {}\n              ]\n            },\n            \"location\": {},\n            \"malware\": {},\n            \"package\": {},\n            \"pendingOperations\": {\n              \"pendingContentUpdate\": {}\n            },\n            \"permissions\": [\n              {\n                \"grantedTo\": {},\n                \"grantedToIdentities\": [\n                  {}\n                ],\n                \"grantedToIdentitiesV2\": [\n                  {\n                    \"@odata.type\": \"#microsoft.graph.sharePointIdentitySet\",\n                    \"group\": {},\n                    \"siteGroup\": {\n                      \"@odata.type\": \"#microsoft.graph.sharePointIdentity\"\n                    },\n                    \"siteUser\": {}\n                  }\n                ],\n                \"grantedToV2\": {},\n                \"inheritedFrom\": {\n                  \"sharepointIds\": {}\n                },\n                \"invitation\": {\n                  \"invitedBy\": {}\n                },\n                \"link\": {\n                  \"application\": {}\n                },\n                \"roles\": [\n                  null\n                ]\n              }\n            ],\n            \"photo\": {},\n            \"publication\": {},\n            \"remoteItem\": {\n              \"createdBy\": {},\n              \"file\": {},\n              \"fileSystemInfo\": {},\n              \"folder\": {},\n              \"image\": {},\n              \"lastModifiedBy\": {},\n              \"package\": {},\n              \"parentReference\": {},\n              \"shared\": {\n                \"owner\": {},\n                \"sharedBy\": {}\n              },\n              \"sharepointIds\": {},\n              \"specialFolder\": {},\n              \"video\": {}\n            },\n            \"root\": {},\n            \"searchResult\": {},\n            \"shared\": {},\n            \"sharepointIds\": {},\n            \"specialFolder\": {},\n            \"subscriptions\": [\n              {}\n            ],\n            \"thumbnails\": [\n              {\n                \"large\": {},\n                \"medium\": {},\n                \"small\": {},\n                \"source\": {}\n              }\n            ],\n            \"versions\": [\n              {\n                \"@odata.type\": \"#microsoft.graph.driveItemVersion\"\n              }\n            ],\n            \"video\": {},\n            \"workbook\": {\n              \"application\": {},\n              \"comments\": [\n                {\n                  \"replies\": [\n                    {}\n                  ]\n                }\n              ],\n              \"functions\": {},\n              \"names\": [\n                {\n                  \"value\": {},\n                  \"worksheet\": {\n                    \"charts\": [\n                      {\n                        \"axes\": {\n                          \"categoryAxis\": {\n                            \"format\": {\n                              \"font\": {},\n                              \"line\": {}\n                            },\n                            \"majorGridlines\": {\n                              \"format\": {\n                                \"line\": {}\n                              }\n                            },\n                            \"majorUnit\": {},\n                            \"maximum\": {},\n                            \"minimum\": {},\n                            \"minorGridlines\": {},\n                            \"minorUnit\": {},\n                            \"title\": {\n                              \"format\": {\n                                \"font\": {}\n                              }\n                            }\n                          },\n                          \"seriesAxis\": {},\n                          \"valueAxis\": {}\n                        },\n                        \"dataLabels\": {\n                          \"format\": {\n                            \"fill\": {},\n                            \"font\": {}\n                          }\n                        },\n                        \"format\": {\n                          \"fill\": {},\n                          \"font\": {}\n                        },\n                        \"legend\": {\n                          \"format\": {\n                            \"fill\": {},\n                            \"font\": {}\n                          }\n                        },\n                        \"series\": [\n                          {\n                            \"format\": {\n                              \"fill\": {},\n                              \"line\": {}\n                            },\n                            \"points\": [\n                              {\n                                \"format\": {\n                                  \"fill\": {}\n                                },\n                                \"value\": {}\n                              }\n                            ]\n                          }\n                        ],\n                        \"title\": {\n                          \"format\": {\n                            \"fill\": {},\n                            \"font\": {}\n                          }\n                        },\n                        \"worksheet\": {}\n                      }\n                    ],\n                    \"names\": [\n                      {}\n                    ],\n                    \"pivotTables\": [\n                      {\n                        \"worksheet\": {}\n                      }\n                    ],\n                    \"protection\": {\n                      \"options\": {}\n                    },\n                    \"tables\": [\n                      {\n                        \"columns\": [\n                          {\n                            \"filter\": {\n                              \"criteria\": {\n                                \"icon\": {},\n                                \"values\": {}\n                              }\n                            },\n                            \"values\": {}\n                          }\n                        ],\n                        \"rows\": [\n                          {\n                            \"values\": {}\n                          }\n                        ],\n                        \"sort\": {\n                          \"fields\": [\n                            {\n                              \"icon\": {}\n                            }\n                          ]\n                        },\n                        \"worksheet\": {}\n                      }\n                    ]\n                  }\n                }\n              ],\n              \"operations\": [\n                {\n                  \"error\": {\n                    \"innerError\": {}\n                  }\n                }\n              ],\n              \"tables\": [\n                {}\n              ],\n              \"worksheets\": [\n                {}\n              ]\n            }\n          }\n        ],\n        \"following\": [\n          {}\n        ],\n        \"items\": [\n          {}\n        ],\n        \"list\": {\n          \"@odata.type\": \"#microsoft.graph.list\",\n          \"columns\": [\n            {\n              \"boolean\": {},\n              \"calculated\": {},\n              \"choice\": {\n                \"choices\": [\n                  null\n                ]\n              },\n              \"contentApprovalStatus\": {},\n              \"currency\": {},\n              \"dateTime\": {},\n              \"defaultValue\": {},\n              \"geolocation\": {},\n              \"hyperlinkOrPicture\": {},\n              \"lookup\": {},\n              \"number\": {},\n              \"personOrGroup\": {},\n              \"sourceColumn\": {},\n              \"sourceContentType\": {},\n              \"term\": {\n                \"parentTerm\": {\n                  \"children\": [\n                    {}\n                  ],\n                  \"descriptions\": [\n                    {}\n                  ],\n                  \"labels\": [\n                    {}\n                  ],\n                  \"properties\": [\n                    {}\n                  ],\n                  \"relations\": [\n                    {\n                      \"fromTerm\": {},\n                      \"set\": {\n                        \"children\": [\n                          {}\n                        ],\n                        \"localizedNames\": [\n                          {}\n                        ],\n                        \"parentGroup\": {\n                          \"sets\": [\n                            {}\n                          ]\n                        },\n                        \"properties\": [\n                          {}\n                        ],\n                        \"relations\": [\n                          {}\n                        ],\n                        \"terms\": [\n                          {}\n                        ]\n                      },\n                      \"toTerm\": {}\n                    }\n                  ],\n                  \"set\": {}\n                },\n                \"termSet\": {}\n              },\n              \"text\": {},\n              \"thumbnail\": {},\n              \"validation\": {\n                \"descriptions\": [\n                  {}\n                ]\n              }\n            }\n          ],\n          \"contentTypes\": [\n            {\n              \"associatedHubsUrls\": [\n                null\n              ],\n              \"base\": {},\n              \"baseTypes\": [\n                {}\n              ],\n              \"columnLinks\": [\n                {}\n              ],\n              \"columnPositions\": [\n                {}\n              ],\n              \"columns\": [\n                {}\n              ],\n              \"documentSet\": {\n                \"allowedContentTypes\": [\n                  {}\n                ],\n                \"defaultContents\": [\n                  {\n                    \"contentType\": {}\n                  }\n                ],\n                \"sharedColumns\": [\n                  {}\n                ],\n                \"welcomePageColumns\": [\n                  {}\n                ]\n              },\n              \"documentTemplate\": {},\n              \"inheritedFrom\": {},\n              \"order\": {}\n            }\n          ],\n          \"drive\": {},\n          \"items\": [\n            {}\n          ],\n          \"list\": {},\n          \"operations\": [\n            {\n              \"error\": {\n                \"details\": [\n                  {}\n                ],\n                \"innerError\": {\n                  \"details\": [\n                    {}\n                  ]\n                }\n              }\n            }\n          ],\n          \"sharepointIds\": {},\n          \"subscriptions\": [\n            {}\n          ],\n          \"system\": {}\n        },\n        \"owner\": {},\n        \"quota\": {\n          \"storagePlanInformation\": {}\n        },\n        \"root\": {},\n        \"sharePointIds\": {},\n        \"special\": [\n          {}\n        ],\n        \"system\": {}\n      },\n      \"drives\": [\n        {}\n      ],\n      \"employeeOrgData\": {},\n      \"events\": [\n        {}\n      ],\n      \"extensions\": [\n        {}\n      ],\n      \"followedSites\": [\n        {}\n      ],\n      \"identities\": [\n        {}\n      ],\n      \"imAddresses\": [\n        null\n      ],\n      \"inferenceClassification\": {\n        \"overrides\": [\n          {\n            \"senderEmailAddress\": {}\n          }\n        ]\n      },\n      \"insights\": {\n        \"shared\": [\n          {\n            \"lastShared\": {\n              \"sharedBy\": {},\n              \"sharingReference\": {}\n            },\n            \"lastSharedMethod\": {},\n            \"resource\": {},\n            \"resourceReference\": {},\n            \"resourceVisualization\": {},\n            \"sharingHistory\": [\n              {}\n            ]\n          }\n        ],\n        \"trending\": [\n          {\n            \"resource\": {},\n            \"resourceReference\": {},\n            \"resourceVisualization\": {}\n          }\n        ],\n        \"used\": [\n          {\n            \"lastUsed\": {},\n            \"resource\": {},\n            \"resourceReference\": {},\n            \"resourceVisualization\": {}\n          }\n        ]\n      },\n      \"interests\": [\n        null\n      ],\n      \"joinedTeams\": [\n        {\n          \"allChannels\": [\n            {\n              \"filesFolder\": {},\n              \"members\": [\n                {}\n              ],\n              \"messages\": [\n                {}\n              ],\n              \"sharedWithTeams\": [\n                {\n                  \"team\": {},\n                  \"allowedMembers\": [\n                    {}\n                  ]\n                }\n              ],\n              \"tabs\": [\n                {}\n              ]\n            }\n          ],\n          \"channels\": [\n            {}\n          ],\n          \"funSettings\": {},\n          \"group\": {\n            \"@odata.type\": \"#microsoft.graph.group\",\n            \"acceptedSenders\": [\n              {}\n            ],\n            \"appRoleAssignments\": [\n              {}\n            ],\n            \"assignedLabels\": [\n              {}\n            ],\n            \"assignedLicenses\": [\n              {}\n            ],\n            \"calendar\": {},\n            \"calendarView\": [\n              {}\n            ],\n            \"conversations\": [\n              {\n                \"threads\": [\n                  {\n                    \"ccRecipients\": [\n                      {}\n                    ],\n                    \"posts\": [\n                      {\n                        \"@odata.type\": \"#microsoft.graph.post\",\n                        \"attachments\": [\n                          {}\n                        ],\n                        \"body\": {},\n                        \"extensions\": [\n                          {}\n                        ],\n                        \"from\": {},\n                        \"inReplyTo\": {},\n                        \"multiValueExtendedProperties\": [\n                          {}\n                        ],\n                        \"newParticipants\": [\n                          {}\n                        ],\n                        \"sender\": {},\n                        \"singleValueExtendedProperties\": [\n                          {}\n                        ]\n                      }\n                    ],\n                    \"toRecipients\": [\n                      {}\n                    ],\n                    \"uniqueSenders\": [\n                      null\n                    ]\n                  }\n                ],\n                \"uniqueSenders\": [\n                  null\n                ]\n              }\n            ],\n            \"createdOnBehalfOf\": {},\n            \"drive\": {},\n            \"drives\": [\n              {}\n            ],\n            \"events\": [\n              {}\n            ],\n            \"extensions\": [\n              {}\n            ],\n            \"groupLifecyclePolicies\": [\n              {}\n            ],\n            \"groupTypes\": [\n              null\n            ],\n            \"licenseProcessingState\": {},\n            \"memberOf\": [\n              {}\n            ],\n            \"members\": [\n              {}\n            ],\n            \"membersWithLicenseErrors\": [\n              {}\n            ],\n            \"onPremisesProvisioningErrors\": [\n              {}\n            ],\n            \"onenote\": {\n              \"notebooks\": [\n                {\n                  \"@odata.type\": \"#microsoft.graph.notebook\",\n                  \"createdBy\": {},\n                  \"lastModifiedBy\": {},\n                  \"links\": {\n                    \"oneNoteClientUrl\": {},\n                    \"oneNoteWebUrl\": {}\n                  },\n                  \"sectionGroups\": [\n                    {\n                      \"@odata.type\": \"#microsoft.graph.sectionGroup\",\n                      \"parentNotebook\": {},\n                      \"parentSectionGroup\": {},\n                      \"sectionGroups\": [\n                        {}\n                      ],\n                      \"sections\": [\n                        {\n                          \"@odata.type\": \"#microsoft.graph.onenoteSection\",\n                          \"links\": {\n                            \"oneNoteClientUrl\": {},\n                            \"oneNoteWebUrl\": {}\n                          },\n                          \"pages\": [\n                            {\n                              \"@odata.type\": \"#microsoft.graph.onenotePage\",\n                              \"links\": {\n                                \"oneNoteClientUrl\": {},\n                                \"oneNoteWebUrl\": {}\n                              },\n                              \"parentNotebook\": {},\n                              \"parentSection\": {},\n                              \"userTags\": [\n                                null\n                              ]\n                            }\n                          ],\n                          \"parentNotebook\": {},\n                          \"parentSectionGroup\": {}\n                        }\n                      ]\n                    }\n                  ],\n                  \"sections\": [\n                    {}\n                  ]\n                }\n              ],\n              \"operations\": [\n                {\n                  \"error\": {}\n                }\n              ],\n              \"pages\": [\n                {}\n              ],\n              \"resources\": [\n                {\n                  \"@odata.type\": \"#microsoft.graph.onenoteResource\"\n                }\n              ],\n              \"sectionGroups\": [\n                {}\n              ],\n              \"sections\": [\n                {}\n              ]\n            },\n            \"owners\": [\n              {}\n            ],\n            \"permissionGrants\": [\n              {\n                \"@odata.type\": \"#microsoft.graph.resourceSpecificPermissionGrant\"\n              }\n            ],\n            \"photo\": {},\n            \"photos\": [\n              {}\n            ],\n            \"planner\": {\n              \"plans\": [\n                {\n                  \"buckets\": [\n                    {\n                      \"tasks\": [\n                        {\n                          \"appliedCategories\": {},\n                          \"assignedToTaskBoardFormat\": {\n                            \"orderHintsByAssignee\": {}\n                          },\n                          \"assignments\": {},\n                          \"bucketTaskBoardFormat\": {},\n                          \"completedBy\": {},\n                          \"createdBy\": {},\n                          \"details\": {\n                            \"checklist\": {},\n                            \"references\": {}\n                          },\n                          \"previewType\": {},\n                          \"progressTaskBoardFormat\": {}\n                        }\n                      ]\n                    }\n                  ],\n                  \"container\": {},\n                  \"createdBy\": {},\n                  \"details\": {\n                    \"categoryDescriptions\": {},\n                    \"sharedWith\": {}\n                  },\n                  \"tasks\": [\n                    {}\n                  ]\n                }\n              ]\n            },\n            \"proxyAddresses\": [\n              null\n            ],\n            \"rejectedSenders\": [\n              {}\n            ],\n            \"settings\": [\n              {\n                \"values\": [\n                  {}\n                ]\n              }\n            ],\n            \"sites\": [\n              {}\n            ],\n            \"team\": {},\n            \"threads\": [\n              {}\n            ],\n            \"transitiveMemberOf\": [\n              {}\n            ],\n            \"transitiveMembers\": [\n              {}\n            ]\n          },\n          \"guestSettings\": {},\n          \"incomingChannels\": [\n            {}\n          ],\n          \"installedApps\": [\n            {}\n          ],\n          \"memberSettings\": {},\n          \"members\": [\n            {}\n          ],\n          \"messagingSettings\": {},\n          \"operations\": [\n            {\n              \"error\": {}\n            }\n          ],\n          \"photo\": {},\n          \"primaryChannel\": {},\n          \"schedule\": {\n            \"offerShiftRequests\": [\n              {\n                \"@odata.type\": \"#microsoft.graph.offerShiftRequest\",\n                \"lastModifiedBy\": {}\n              }\n            ],\n            \"openShiftChangeRequests\": [\n              {\n                \"@odata.type\": \"#microsoft.graph.openShiftChangeRequest\"\n              }\n            ],\n            \"openShifts\": [\n              {\n                \"@odata.type\": \"#microsoft.graph.openShift\",\n                \"draftOpenShift\": {\n                  \"@odata.type\": \"#microsoft.graph.openShiftItem\",\n                  \"activities\": [\n                    {\n                      \"theme\": {}\n                    }\n                  ]\n                },\n                \"sharedOpenShift\": {}\n              }\n            ],\n            \"provisionStatus\": {},\n            \"schedulingGroups\": [\n              {\n                \"@odata.type\": \"#microsoft.graph.schedulingGroup\",\n                \"userIds\": [\n                  null\n                ]\n              }\n            ],\n            \"shifts\": [\n              {\n                \"@odata.type\": \"#microsoft.graph.shift\",\n                \"draftShift\": {},\n                \"sharedShift\": {}\n              }\n            ],\n            \"swapShiftsChangeRequests\": [\n              {\n                \"@odata.type\": \"#microsoft.graph.swapShiftsChangeRequest\"\n              }\n            ],\n            \"timeOffReasons\": [\n              {\n                \"@odata.type\": \"#microsoft.graph.timeOffReason\"\n              }\n            ],\n            \"timeOffRequests\": [\n              {\n                \"@odata.type\": \"#microsoft.graph.timeOffRequest\"\n              }\n            ],\n            \"timesOff\": [\n              {\n                \"@odata.type\": \"#microsoft.graph.timeOff\",\n                \"draftTimeOff\": {},\n                \"sharedTimeOff\": {}\n              }\n            ],\n            \"workforceIntegrationIds\": [\n              null\n            ]\n          },\n          \"summary\": {},\n          \"tags\": [\n            {\n              \"members\": [\n                {}\n              ]\n            }\n          ],\n          \"template\": {}\n        }\n      ],\n      \"licenseAssignmentStates\": [\n        {\n          \"disabledPlans\": [\n            null\n          ]\n        }\n      ],\n      \"licenseDetails\": [\n        {\n          \"servicePlans\": [\n            {}\n          ]\n        }\n      ],\n      \"mailFolders\": [\n        {\n          \"childFolders\": [\n            {}\n          ],\n          \"messageRules\": [\n            {\n              \"actions\": {\n                \"assignCategories\": [\n                  null\n                ],\n                \"forwardAsAttachmentTo\": [\n                  {}\n                ],\n                \"forwardTo\": [\n                  {}\n                ],\n                \"markImportance\": {},\n                \"redirectTo\": [\n                  {}\n                ]\n              },\n              \"conditions\": {\n                \"bodyContains\": [\n                  null\n                ],\n                \"bodyOrSubjectContains\": [\n                  null\n                ],\n                \"categories\": [\n                  null\n                ],\n                \"fromAddresses\": [\n                  {}\n                ],\n                \"headerContains\": [\n                  null\n                ],\n                \"importance\": {},\n                \"recipientContains\": [\n                  null\n                ],\n                \"senderContains\": [\n                  null\n                ],\n                \"sensitivity\": {},\n                \"sentToAddresses\": [\n                  {}\n                ],\n                \"subjectContains\": [\n                  null\n                ],\n                \"withinSizeRange\": {}\n              },\n              \"exceptions\": {}\n            }\n          ],\n          \"messages\": [\n            {\n              \"@odata.type\": \"#microsoft.graph.message\",\n              \"attachments\": [\n                {}\n              ],\n              \"bccRecipients\": [\n                {}\n              ],\n              \"body\": {},\n              \"ccRecipients\": [\n                {}\n              ],\n              \"extensions\": [\n                {}\n              ],\n              \"flag\": {\n                \"completedDateTime\": {},\n                \"dueDateTime\": {},\n                \"startDateTime\": {}\n              },\n              \"from\": {},\n              \"importance\": {},\n              \"inferenceClassification\": {},\n              \"internetMessageHeaders\": [\n                {}\n              ],\n              \"multiValueExtendedProperties\": [\n                {}\n              ],\n              \"replyTo\": [\n                {}\n              ],\n              \"sender\": {},\n              \"singleValueExtendedProperties\": [\n                {}\n              ],\n              \"toRecipients\": [\n                {}\n              ],\n              \"uniqueBody\": {}\n            }\n          ],\n          \"multiValueExtendedProperties\": [\n            {}\n          ],\n          \"singleValueExtendedProperties\": [\n            {}\n          ]\n        }\n      ],\n      \"mailboxSettings\": {\n        \"automaticRepliesSetting\": {\n          \"scheduledEndDateTime\": {},\n          \"scheduledStartDateTime\": {}\n        },\n        \"language\": {},\n        \"workingHours\": {\n          \"daysOfWeek\": [\n            {}\n          ],\n          \"timeZone\": {}\n        }\n      },\n      \"managedAppRegistrations\": [\n        {\n          \"appIdentifier\": {},\n          \"appliedPolicies\": [\n            {}\n          ],\n          \"flaggedReasons\": [\n            null\n          ],\n          \"intendedPolicies\": [\n            {}\n          ],\n          \"operations\": [\n            {}\n          ]\n        }\n      ],\n      \"managedDevices\": [\n        {\n          \"configurationManagerClientEnabledFeatures\": {},\n          \"deviceActionResults\": [\n            {}\n          ],\n          \"deviceCategory\": {},\n          \"deviceCompliancePolicyStates\": [\n            {\n              \"settingStates\": [\n                {\n                  \"sources\": [\n                    {}\n                  ]\n                }\n              ],\n              \"state\": {}\n            }\n          ],\n          \"deviceConfigurationStates\": [\n            {\n              \"platformType\": {},\n              \"settingStates\": [\n                {\n                  \"sources\": [\n                    {}\n                  ],\n                  \"state\": {}\n                }\n              ],\n              \"state\": {}\n            }\n          ],\n          \"deviceHealthAttestationState\": {},\n          \"users\": [\n            {}\n          ]\n        }\n      ],\n      \"manager\": {},\n      \"memberOf\": [\n        {}\n      ],\n      \"messages\": [\n        {}\n      ],\n      \"oauth2PermissionGrants\": [\n        {}\n      ],\n      \"onPremisesExtensionAttributes\": {},\n      \"onPremisesProvisioningErrors\": [\n        {}\n      ],\n      \"onenote\": {},\n      \"onlineMeetings\": [\n        {\n          \"attendanceReports\": [\n            {\n              \"attendanceRecords\": [\n                {\n                  \"attendanceIntervals\": [\n                    {}\n                  ],\n                  \"identity\": {}\n                }\n              ]\n            }\n          ],\n          \"audioConferencing\": {\n            \"tollFreeNumbers\": [\n              null\n            ],\n            \"tollNumbers\": [\n              null\n            ]\n          },\n          \"broadcastSettings\": {\n            \"captions\": {\n              \"translationLanguages\": [\n                null\n              ]\n            }\n          },\n          \"chatInfo\": {},\n          \"joinInformation\": {},\n          \"joinMeetingIdSettings\": {},\n          \"lobbyBypassSettings\": {},\n          \"participants\": {\n            \"attendees\": [\n              {\n                \"identity\": {}\n              }\n            ],\n            \"organizer\": {}\n          }\n        }\n      ],\n      \"otherMails\": [\n        null\n      ],\n      \"outlook\": {\n        \"masterCategories\": [\n          {}\n        ]\n      },\n      \"ownedDevices\": [\n        {}\n      ],\n      \"ownedObjects\": [\n        {}\n      ],\n      \"passwordProfile\": {},\n      \"pastProjects\": [\n        null\n      ],\n      \"people\": [\n        {\n          \"personType\": {},\n          \"phones\": [\n            {}\n          ],\n          \"postalAddresses\": [\n            {}\n          ],\n          \"scoredEmailAddresses\": [\n            {}\n          ],\n          \"websites\": [\n            {}\n          ]\n        }\n      ],\n      \"photo\": {},\n      \"photos\": [\n        {}\n      ],\n      \"planner\": {\n        \"plans\": [\n          {}\n        ],\n        \"tasks\": [\n          {}\n        ]\n      },\n      \"presence\": {},\n      \"provisionedPlans\": [\n        {}\n      ],\n      \"proxyAddresses\": [\n        null\n      ],\n      \"registeredDevices\": [\n        {}\n      ],\n      \"responsibilities\": [\n        null\n      ],\n      \"schools\": [\n        null\n      ],\n      \"scopedRoleMemberOf\": [\n        {\n          \"roleMemberInfo\": {}\n        }\n      ],\n      \"settings\": {\n        \"shiftPreferences\": {\n          \"@odata.type\": \"#microsoft.graph.shiftPreferences\",\n          \"availability\": [\n            {\n              \"recurrence\": {},\n              \"timeSlots\": [\n                {}\n              ]\n            }\n          ]\n        }\n      },\n      \"skills\": [\n        null\n      ],\n      \"teamwork\": {\n        \"associatedTeams\": [\n          {}\n        ],\n        \"installedApps\": [\n          {\n            \"@odata.type\": \"#microsoft.graph.userScopeTeamsAppInstallation\",\n            \"chat\": {}\n          }\n        ]\n      },\n      \"todo\": {\n        \"lists\": [\n          {\n            \"extensions\": [\n              {}\n            ],\n            \"tasks\": [\n              {\n                \"attachmentSessions\": [\n                  {\n                    \"nextExpectedRanges\": [\n                      null\n                    ]\n                  }\n                ],\n                \"attachments\": [\n                  {}\n                ],\n                \"body\": {},\n                \"categories\": [\n                  null\n                ],\n                \"checklistItems\": [\n                  {}\n                ],\n                \"completedDateTime\": {},\n                \"dueDateTime\": {},\n                \"extensions\": [\n                  {}\n                ],\n                \"importance\": {},\n                \"linkedResources\": [\n                  {}\n                ],\n                \"recurrence\": {},\n                \"reminderDateTime\": {},\n                \"startDateTime\": {}\n              }\n            ]\n          }\n        ]\n      },\n      \"transitiveMemberOf\": [\n        {}\n      ]\n    },\n    \"lastModifiedBy\": {},\n    \"lastModifiedByUser\": {},\n    \"parentReference\": {},\n    \"analytics\": {},\n    \"columns\": [\n      {}\n    ],\n    \"contentTypes\": [\n      {}\n    ],\n    \"drive\": {},\n    \"drives\": [\n      {}\n    ],\n    \"error\": {},\n    \"externalColumns\": [\n      {}\n    ],\n    \"items\": [\n      {}\n    ],\n    \"lists\": [\n      {}\n    ],\n    \"onenote\": {},\n    \"operations\": [\n      {}\n    ],\n    \"permissions\": [\n      {}\n    ],\n    \"root\": {},\n    \"sharepointIds\": {},\n    \"siteCollection\": {\n      \"root\": {}\n    },\n    \"sites\": [\n      {}\n    ],\n    \"termStore\": {\n      \"groups\": [\n        {}\n      ],\n      \"languageTags\": [\n        null\n      ],\n      \"sets\": [\n        {}\n      ]\n    },\n    \"termStores\": [\n      {}\n    ]\n  }\n]",
			"routing": {
				"send": {
					"property": "value",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Sites Actions"
					],
					"operation": [
						"Sites Add"
					]
				}
			}
		},
		{
			"displayName": "POST /sites/microsoft.graph.remove",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Sites Actions"
					],
					"operation": [
						"Sites Remove"
					]
				}
			}
		},
		{
			"displayName": "Value",
			"name": "value",
			"type": "json",
			"default": "[\n  {\n    \"@odata.type\": \"#microsoft.graph.site\",\n    \"createdBy\": {\n      \"application\": {},\n      \"device\": {},\n      \"user\": {}\n    },\n    \"createdByUser\": {\n      \"@odata.type\": \"#microsoft.graph.user\",\n      \"activities\": [\n        {\n          \"contentInfo\": {},\n          \"historyItems\": [\n            {\n              \"activity\": {}\n            }\n          ],\n          \"status\": {},\n          \"visualElements\": {\n            \"attribution\": {},\n            \"content\": {}\n          }\n        }\n      ],\n      \"agreementAcceptances\": [\n        {}\n      ],\n      \"appRoleAssignments\": [\n        {\n          \"@odata.type\": \"#microsoft.graph.appRoleAssignment\"\n        }\n      ],\n      \"assignedLicenses\": [\n        {\n          \"disabledPlans\": [\n            null\n          ]\n        }\n      ],\n      \"assignedPlans\": [\n        {}\n      ],\n      \"authentication\": {\n        \"emailMethods\": [\n          {\n            \"@odata.type\": \"#microsoft.graph.emailAuthenticationMethod\"\n          }\n        ],\n        \"fido2Methods\": [\n          {\n            \"@odata.type\": \"#microsoft.graph.fido2AuthenticationMethod\",\n            \"attestationCertificates\": [\n              null\n            ]\n          }\n        ],\n        \"methods\": [\n          {}\n        ],\n        \"microsoftAuthenticatorMethods\": [\n          {\n            \"@odata.type\": \"#microsoft.graph.microsoftAuthenticatorAuthenticationMethod\",\n            \"device\": {\n              \"@odata.type\": \"#microsoft.graph.device\",\n              \"alternativeSecurityIds\": [\n                {}\n              ],\n              \"extensions\": [\n                {}\n              ],\n              \"memberOf\": [\n                {}\n              ],\n              \"physicalIds\": [\n                null\n              ],\n              \"registeredOwners\": [\n                {}\n              ],\n              \"registeredUsers\": [\n                {}\n              ],\n              \"systemLabels\": [\n                null\n              ],\n              \"transitiveMemberOf\": [\n                {}\n              ]\n            }\n          }\n        ],\n        \"operations\": [\n          {}\n        ],\n        \"passwordMethods\": [\n          {\n            \"@odata.type\": \"#microsoft.graph.passwordAuthenticationMethod\"\n          }\n        ],\n        \"phoneMethods\": [\n          {\n            \"@odata.type\": \"#microsoft.graph.phoneAuthenticationMethod\"\n          }\n        ],\n        \"softwareOathMethods\": [\n          {\n            \"@odata.type\": \"#microsoft.graph.softwareOathAuthenticationMethod\"\n          }\n        ],\n        \"temporaryAccessPassMethods\": [\n          {\n            \"@odata.type\": \"#microsoft.graph.temporaryAccessPassAuthenticationMethod\"\n          }\n        ],\n        \"windowsHelloForBusinessMethods\": [\n          {\n            \"@odata.type\": \"#microsoft.graph.windowsHelloForBusinessAuthenticationMethod\",\n            \"device\": {}\n          }\n        ]\n      },\n      \"authorizationInfo\": {\n        \"certificateUserIds\": [\n          null\n        ]\n      },\n      \"businessPhones\": [\n        null\n      ],\n      \"calendar\": {\n        \"allowedOnlineMeetingProviders\": [\n          null\n        ],\n        \"calendarPermissions\": [\n          {\n            \"allowedRoles\": [\n              null\n            ],\n            \"emailAddress\": {},\n            \"role\": {}\n          }\n        ],\n        \"calendarView\": [\n          {\n            \"@odata.type\": \"#microsoft.graph.event\",\n            \"categories\": [\n              null\n            ],\n            \"attachments\": [\n              {}\n            ],\n            \"attendees\": [\n              {\n                \"@odata.type\": \"#microsoft.graph.attendee\",\n                \"emailAddress\": {},\n                \"proposedNewTime\": {\n                  \"end\": {},\n                  \"start\": {}\n                },\n                \"status\": {}\n              }\n            ],\n            \"body\": {},\n            \"calendar\": {},\n            \"end\": {},\n            \"extensions\": [\n              {}\n            ],\n            \"instances\": [\n              {}\n            ],\n            \"location\": {\n              \"address\": {},\n              \"coordinates\": {}\n            },\n            \"locations\": [\n              {}\n            ],\n            \"multiValueExtendedProperties\": [\n              {\n                \"value\": [\n                  null\n                ]\n              }\n            ],\n            \"onlineMeeting\": {\n              \"phones\": [\n                {}\n              ],\n              \"tollFreeNumbers\": [\n                null\n              ]\n            },\n            \"onlineMeetingProvider\": {},\n            \"organizer\": {},\n            \"recurrence\": {\n              \"pattern\": {\n                \"daysOfWeek\": [\n                  null\n                ],\n                \"firstDayOfWeek\": {}\n              },\n              \"range\": {}\n            },\n            \"responseStatus\": {},\n            \"singleValueExtendedProperties\": [\n              {}\n            ],\n            \"start\": {}\n          }\n        ],\n        \"defaultOnlineMeetingProvider\": {},\n        \"events\": [\n          {}\n        ],\n        \"multiValueExtendedProperties\": [\n          {}\n        ],\n        \"owner\": {},\n        \"singleValueExtendedProperties\": [\n          {}\n        ]\n      },\n      \"calendarGroups\": [\n        {\n          \"calendars\": [\n            {}\n          ]\n        }\n      ],\n      \"calendarView\": [\n        {}\n      ],\n      \"calendars\": [\n        {}\n      ],\n      \"chats\": [\n        {\n          \"installedApps\": [\n            {\n              \"teamsApp\": {\n                \"appDefinitions\": [\n                  {\n                    \"bot\": {},\n                    \"createdBy\": {}\n                  }\n                ]\n              },\n              \"teamsAppDefinition\": {}\n            }\n          ],\n          \"lastMessagePreview\": {\n            \"body\": {},\n            \"eventDetail\": {},\n            \"from\": {\n              \"@odata.type\": \"#microsoft.graph.chatMessageFromIdentitySet\"\n            }\n          },\n          \"members\": [\n            {\n              \"roles\": [\n                null\n              ]\n            }\n          ],\n          \"messages\": [\n            {\n              \"attachments\": [\n                {}\n              ],\n              \"body\": {},\n              \"channelIdentity\": {},\n              \"eventDetail\": {},\n              \"from\": {},\n              \"hostedContents\": [\n                {}\n              ],\n              \"mentions\": [\n                {\n                  \"mentioned\": {\n                    \"@odata.type\": \"#microsoft.graph.chatMessageMentionedIdentitySet\",\n                    \"conversation\": {\n                      \"@odata.type\": \"#microsoft.graph.teamworkConversationIdentity\"\n                    }\n                  }\n                }\n              ],\n              \"messageType\": {},\n              \"policyViolation\": {\n                \"policyTip\": {\n                  \"matchedConditionDescriptions\": [\n                    null\n                  ]\n                }\n              },\n              \"reactions\": [\n                {\n                  \"user\": {\n                    \"@odata.type\": \"#microsoft.graph.chatMessageReactionIdentitySet\"\n                  }\n                }\n              ],\n              \"replies\": [\n                {}\n              ]\n            }\n          ],\n          \"onlineMeetingInfo\": {\n            \"organizer\": {\n              \"@odata.type\": \"#microsoft.graph.teamworkUserIdentity\"\n            }\n          },\n          \"pinnedMessages\": [\n            {\n              \"message\": {}\n            }\n          ],\n          \"tabs\": [\n            {\n              \"configuration\": {},\n              \"teamsApp\": {}\n            }\n          ],\n          \"viewpoint\": {}\n        }\n      ],\n      \"contactFolders\": [\n        {\n          \"childFolders\": [\n            {}\n          ],\n          \"contacts\": [\n            {\n              \"@odata.type\": \"#microsoft.graph.contact\",\n              \"businessAddress\": {},\n              \"businessPhones\": [\n                null\n              ],\n              \"children\": [\n                null\n              ],\n              \"emailAddresses\": [\n                {}\n              ],\n              \"extensions\": [\n                {}\n              ],\n              \"homeAddress\": {},\n              \"homePhones\": [\n                null\n              ],\n              \"imAddresses\": [\n                null\n              ],\n              \"multiValueExtendedProperties\": [\n                {}\n              ],\n              \"otherAddress\": {},\n              \"photo\": {},\n              \"singleValueExtendedProperties\": [\n                {}\n              ]\n            }\n          ],\n          \"multiValueExtendedProperties\": [\n            {}\n          ],\n          \"singleValueExtendedProperties\": [\n            {}\n          ]\n        }\n      ],\n      \"contacts\": [\n        {}\n      ],\n      \"createdObjects\": [\n        {}\n      ],\n      \"deviceManagementTroubleshootingEvents\": [\n        {}\n      ],\n      \"directReports\": [\n        {}\n      ],\n      \"drive\": {\n        \"@odata.type\": \"#microsoft.graph.drive\",\n        \"bundles\": [\n          {\n            \"@odata.type\": \"#microsoft.graph.driveItem\",\n            \"analytics\": {\n              \"allTime\": {\n                \"access\": {},\n                \"activities\": [\n                  {\n                    \"access\": {},\n                    \"actor\": {},\n                    \"driveItem\": {}\n                  }\n                ],\n                \"create\": {},\n                \"delete\": {},\n                \"edit\": {},\n                \"incompleteData\": {},\n                \"move\": {}\n              },\n              \"itemActivityStats\": [\n                {}\n              ],\n              \"lastSevenDays\": {}\n            },\n            \"audio\": {},\n            \"bundle\": {\n              \"album\": {}\n            },\n            \"children\": [\n              {}\n            ],\n            \"deleted\": {},\n            \"file\": {\n              \"hashes\": {}\n            },\n            \"fileSystemInfo\": {},\n            \"folder\": {\n              \"view\": {}\n            },\n            \"image\": {},\n            \"listItem\": {\n              \"@odata.type\": \"#microsoft.graph.listItem\",\n              \"analytics\": {},\n              \"contentType\": {},\n              \"documentSetVersions\": [\n                {\n                  \"@odata.type\": \"#microsoft.graph.documentSetVersion\",\n                  \"lastModifiedBy\": {},\n                  \"publication\": {},\n                  \"fields\": {},\n                  \"createdBy\": {},\n                  \"items\": [\n                    {}\n                  ]\n                }\n              ],\n              \"driveItem\": {},\n              \"fields\": {},\n              \"sharepointIds\": {},\n              \"versions\": [\n                {}\n              ]\n            },\n            \"location\": {},\n            \"malware\": {},\n            \"package\": {},\n            \"pendingOperations\": {\n              \"pendingContentUpdate\": {}\n            },\n            \"permissions\": [\n              {\n                \"grantedTo\": {},\n                \"grantedToIdentities\": [\n                  {}\n                ],\n                \"grantedToIdentitiesV2\": [\n                  {\n                    \"@odata.type\": \"#microsoft.graph.sharePointIdentitySet\",\n                    \"group\": {},\n                    \"siteGroup\": {\n                      \"@odata.type\": \"#microsoft.graph.sharePointIdentity\"\n                    },\n                    \"siteUser\": {}\n                  }\n                ],\n                \"grantedToV2\": {},\n                \"inheritedFrom\": {\n                  \"sharepointIds\": {}\n                },\n                \"invitation\": {\n                  \"invitedBy\": {}\n                },\n                \"link\": {\n                  \"application\": {}\n                },\n                \"roles\": [\n                  null\n                ]\n              }\n            ],\n            \"photo\": {},\n            \"publication\": {},\n            \"remoteItem\": {\n              \"createdBy\": {},\n              \"file\": {},\n              \"fileSystemInfo\": {},\n              \"folder\": {},\n              \"image\": {},\n              \"lastModifiedBy\": {},\n              \"package\": {},\n              \"parentReference\": {},\n              \"shared\": {\n                \"owner\": {},\n                \"sharedBy\": {}\n              },\n              \"sharepointIds\": {},\n              \"specialFolder\": {},\n              \"video\": {}\n            },\n            \"root\": {},\n            \"searchResult\": {},\n            \"shared\": {},\n            \"sharepointIds\": {},\n            \"specialFolder\": {},\n            \"subscriptions\": [\n              {}\n            ],\n            \"thumbnails\": [\n              {\n                \"large\": {},\n                \"medium\": {},\n                \"small\": {},\n                \"source\": {}\n              }\n            ],\n            \"versions\": [\n              {\n                \"@odata.type\": \"#microsoft.graph.driveItemVersion\"\n              }\n            ],\n            \"video\": {},\n            \"workbook\": {\n              \"application\": {},\n              \"comments\": [\n                {\n                  \"replies\": [\n                    {}\n                  ]\n                }\n              ],\n              \"functions\": {},\n              \"names\": [\n                {\n                  \"value\": {},\n                  \"worksheet\": {\n                    \"charts\": [\n                      {\n                        \"axes\": {\n                          \"categoryAxis\": {\n                            \"format\": {\n                              \"font\": {},\n                              \"line\": {}\n                            },\n                            \"majorGridlines\": {\n                              \"format\": {\n                                \"line\": {}\n                              }\n                            },\n                            \"majorUnit\": {},\n                            \"maximum\": {},\n                            \"minimum\": {},\n                            \"minorGridlines\": {},\n                            \"minorUnit\": {},\n                            \"title\": {\n                              \"format\": {\n                                \"font\": {}\n                              }\n                            }\n                          },\n                          \"seriesAxis\": {},\n                          \"valueAxis\": {}\n                        },\n                        \"dataLabels\": {\n                          \"format\": {\n                            \"fill\": {},\n                            \"font\": {}\n                          }\n                        },\n                        \"format\": {\n                          \"fill\": {},\n                          \"font\": {}\n                        },\n                        \"legend\": {\n                          \"format\": {\n                            \"fill\": {},\n                            \"font\": {}\n                          }\n                        },\n                        \"series\": [\n                          {\n                            \"format\": {\n                              \"fill\": {},\n                              \"line\": {}\n                            },\n                            \"points\": [\n                              {\n                                \"format\": {\n                                  \"fill\": {}\n                                },\n                                \"value\": {}\n                              }\n                            ]\n                          }\n                        ],\n                        \"title\": {\n                          \"format\": {\n                            \"fill\": {},\n                            \"font\": {}\n                          }\n                        },\n                        \"worksheet\": {}\n                      }\n                    ],\n                    \"names\": [\n                      {}\n                    ],\n                    \"pivotTables\": [\n                      {\n                        \"worksheet\": {}\n                      }\n                    ],\n                    \"protection\": {\n                      \"options\": {}\n                    },\n                    \"tables\": [\n                      {\n                        \"columns\": [\n                          {\n                            \"filter\": {\n                              \"criteria\": {\n                                \"icon\": {},\n                                \"values\": {}\n                              }\n                            },\n                            \"values\": {}\n                          }\n                        ],\n                        \"rows\": [\n                          {\n                            \"values\": {}\n                          }\n                        ],\n                        \"sort\": {\n                          \"fields\": [\n                            {\n                              \"icon\": {}\n                            }\n                          ]\n                        },\n                        \"worksheet\": {}\n                      }\n                    ]\n                  }\n                }\n              ],\n              \"operations\": [\n                {\n                  \"error\": {\n                    \"innerError\": {}\n                  }\n                }\n              ],\n              \"tables\": [\n                {}\n              ],\n              \"worksheets\": [\n                {}\n              ]\n            }\n          }\n        ],\n        \"following\": [\n          {}\n        ],\n        \"items\": [\n          {}\n        ],\n        \"list\": {\n          \"@odata.type\": \"#microsoft.graph.list\",\n          \"columns\": [\n            {\n              \"boolean\": {},\n              \"calculated\": {},\n              \"choice\": {\n                \"choices\": [\n                  null\n                ]\n              },\n              \"contentApprovalStatus\": {},\n              \"currency\": {},\n              \"dateTime\": {},\n              \"defaultValue\": {},\n              \"geolocation\": {},\n              \"hyperlinkOrPicture\": {},\n              \"lookup\": {},\n              \"number\": {},\n              \"personOrGroup\": {},\n              \"sourceColumn\": {},\n              \"sourceContentType\": {},\n              \"term\": {\n                \"parentTerm\": {\n                  \"children\": [\n                    {}\n                  ],\n                  \"descriptions\": [\n                    {}\n                  ],\n                  \"labels\": [\n                    {}\n                  ],\n                  \"properties\": [\n                    {}\n                  ],\n                  \"relations\": [\n                    {\n                      \"fromTerm\": {},\n                      \"set\": {\n                        \"children\": [\n                          {}\n                        ],\n                        \"localizedNames\": [\n                          {}\n                        ],\n                        \"parentGroup\": {\n                          \"sets\": [\n                            {}\n                          ]\n                        },\n                        \"properties\": [\n                          {}\n                        ],\n                        \"relations\": [\n                          {}\n                        ],\n                        \"terms\": [\n                          {}\n                        ]\n                      },\n                      \"toTerm\": {}\n                    }\n                  ],\n                  \"set\": {}\n                },\n                \"termSet\": {}\n              },\n              \"text\": {},\n              \"thumbnail\": {},\n              \"validation\": {\n                \"descriptions\": [\n                  {}\n                ]\n              }\n            }\n          ],\n          \"contentTypes\": [\n            {\n              \"associatedHubsUrls\": [\n                null\n              ],\n              \"base\": {},\n              \"baseTypes\": [\n                {}\n              ],\n              \"columnLinks\": [\n                {}\n              ],\n              \"columnPositions\": [\n                {}\n              ],\n              \"columns\": [\n                {}\n              ],\n              \"documentSet\": {\n                \"allowedContentTypes\": [\n                  {}\n                ],\n                \"defaultContents\": [\n                  {\n                    \"contentType\": {}\n                  }\n                ],\n                \"sharedColumns\": [\n                  {}\n                ],\n                \"welcomePageColumns\": [\n                  {}\n                ]\n              },\n              \"documentTemplate\": {},\n              \"inheritedFrom\": {},\n              \"order\": {}\n            }\n          ],\n          \"drive\": {},\n          \"items\": [\n            {}\n          ],\n          \"list\": {},\n          \"operations\": [\n            {\n              \"error\": {\n                \"details\": [\n                  {}\n                ],\n                \"innerError\": {\n                  \"details\": [\n                    {}\n                  ]\n                }\n              }\n            }\n          ],\n          \"sharepointIds\": {},\n          \"subscriptions\": [\n            {}\n          ],\n          \"system\": {}\n        },\n        \"owner\": {},\n        \"quota\": {\n          \"storagePlanInformation\": {}\n        },\n        \"root\": {},\n        \"sharePointIds\": {},\n        \"special\": [\n          {}\n        ],\n        \"system\": {}\n      },\n      \"drives\": [\n        {}\n      ],\n      \"employeeOrgData\": {},\n      \"events\": [\n        {}\n      ],\n      \"extensions\": [\n        {}\n      ],\n      \"followedSites\": [\n        {}\n      ],\n      \"identities\": [\n        {}\n      ],\n      \"imAddresses\": [\n        null\n      ],\n      \"inferenceClassification\": {\n        \"overrides\": [\n          {\n            \"senderEmailAddress\": {}\n          }\n        ]\n      },\n      \"insights\": {\n        \"shared\": [\n          {\n            \"lastShared\": {\n              \"sharedBy\": {},\n              \"sharingReference\": {}\n            },\n            \"lastSharedMethod\": {},\n            \"resource\": {},\n            \"resourceReference\": {},\n            \"resourceVisualization\": {},\n            \"sharingHistory\": [\n              {}\n            ]\n          }\n        ],\n        \"trending\": [\n          {\n            \"resource\": {},\n            \"resourceReference\": {},\n            \"resourceVisualization\": {}\n          }\n        ],\n        \"used\": [\n          {\n            \"lastUsed\": {},\n            \"resource\": {},\n            \"resourceReference\": {},\n            \"resourceVisualization\": {}\n          }\n        ]\n      },\n      \"interests\": [\n        null\n      ],\n      \"joinedTeams\": [\n        {\n          \"allChannels\": [\n            {\n              \"filesFolder\": {},\n              \"members\": [\n                {}\n              ],\n              \"messages\": [\n                {}\n              ],\n              \"sharedWithTeams\": [\n                {\n                  \"team\": {},\n                  \"allowedMembers\": [\n                    {}\n                  ]\n                }\n              ],\n              \"tabs\": [\n                {}\n              ]\n            }\n          ],\n          \"channels\": [\n            {}\n          ],\n          \"funSettings\": {},\n          \"group\": {\n            \"@odata.type\": \"#microsoft.graph.group\",\n            \"acceptedSenders\": [\n              {}\n            ],\n            \"appRoleAssignments\": [\n              {}\n            ],\n            \"assignedLabels\": [\n              {}\n            ],\n            \"assignedLicenses\": [\n              {}\n            ],\n            \"calendar\": {},\n            \"calendarView\": [\n              {}\n            ],\n            \"conversations\": [\n              {\n                \"threads\": [\n                  {\n                    \"ccRecipients\": [\n                      {}\n                    ],\n                    \"posts\": [\n                      {\n                        \"@odata.type\": \"#microsoft.graph.post\",\n                        \"attachments\": [\n                          {}\n                        ],\n                        \"body\": {},\n                        \"extensions\": [\n                          {}\n                        ],\n                        \"from\": {},\n                        \"inReplyTo\": {},\n                        \"multiValueExtendedProperties\": [\n                          {}\n                        ],\n                        \"newParticipants\": [\n                          {}\n                        ],\n                        \"sender\": {},\n                        \"singleValueExtendedProperties\": [\n                          {}\n                        ]\n                      }\n                    ],\n                    \"toRecipients\": [\n                      {}\n                    ],\n                    \"uniqueSenders\": [\n                      null\n                    ]\n                  }\n                ],\n                \"uniqueSenders\": [\n                  null\n                ]\n              }\n            ],\n            \"createdOnBehalfOf\": {},\n            \"drive\": {},\n            \"drives\": [\n              {}\n            ],\n            \"events\": [\n              {}\n            ],\n            \"extensions\": [\n              {}\n            ],\n            \"groupLifecyclePolicies\": [\n              {}\n            ],\n            \"groupTypes\": [\n              null\n            ],\n            \"licenseProcessingState\": {},\n            \"memberOf\": [\n              {}\n            ],\n            \"members\": [\n              {}\n            ],\n            \"membersWithLicenseErrors\": [\n              {}\n            ],\n            \"onPremisesProvisioningErrors\": [\n              {}\n            ],\n            \"onenote\": {\n              \"notebooks\": [\n                {\n                  \"@odata.type\": \"#microsoft.graph.notebook\",\n                  \"createdBy\": {},\n                  \"lastModifiedBy\": {},\n                  \"links\": {\n                    \"oneNoteClientUrl\": {},\n                    \"oneNoteWebUrl\": {}\n                  },\n                  \"sectionGroups\": [\n                    {\n                      \"@odata.type\": \"#microsoft.graph.sectionGroup\",\n                      \"parentNotebook\": {},\n                      \"parentSectionGroup\": {},\n                      \"sectionGroups\": [\n                        {}\n                      ],\n                      \"sections\": [\n                        {\n                          \"@odata.type\": \"#microsoft.graph.onenoteSection\",\n                          \"links\": {\n                            \"oneNoteClientUrl\": {},\n                            \"oneNoteWebUrl\": {}\n                          },\n                          \"pages\": [\n                            {\n                              \"@odata.type\": \"#microsoft.graph.onenotePage\",\n                              \"links\": {\n                                \"oneNoteClientUrl\": {},\n                                \"oneNoteWebUrl\": {}\n                              },\n                              \"parentNotebook\": {},\n                              \"parentSection\": {},\n                              \"userTags\": [\n                                null\n                              ]\n                            }\n                          ],\n                          \"parentNotebook\": {},\n                          \"parentSectionGroup\": {}\n                        }\n                      ]\n                    }\n                  ],\n                  \"sections\": [\n                    {}\n                  ]\n                }\n              ],\n              \"operations\": [\n                {\n                  \"error\": {}\n                }\n              ],\n              \"pages\": [\n                {}\n              ],\n              \"resources\": [\n                {\n                  \"@odata.type\": \"#microsoft.graph.onenoteResource\"\n                }\n              ],\n              \"sectionGroups\": [\n                {}\n              ],\n              \"sections\": [\n                {}\n              ]\n            },\n            \"owners\": [\n              {}\n            ],\n            \"permissionGrants\": [\n              {\n                \"@odata.type\": \"#microsoft.graph.resourceSpecificPermissionGrant\"\n              }\n            ],\n            \"photo\": {},\n            \"photos\": [\n              {}\n            ],\n            \"planner\": {\n              \"plans\": [\n                {\n                  \"buckets\": [\n                    {\n                      \"tasks\": [\n                        {\n                          \"appliedCategories\": {},\n                          \"assignedToTaskBoardFormat\": {\n                            \"orderHintsByAssignee\": {}\n                          },\n                          \"assignments\": {},\n                          \"bucketTaskBoardFormat\": {},\n                          \"completedBy\": {},\n                          \"createdBy\": {},\n                          \"details\": {\n                            \"checklist\": {},\n                            \"references\": {}\n                          },\n                          \"previewType\": {},\n                          \"progressTaskBoardFormat\": {}\n                        }\n                      ]\n                    }\n                  ],\n                  \"container\": {},\n                  \"createdBy\": {},\n                  \"details\": {\n                    \"categoryDescriptions\": {},\n                    \"sharedWith\": {}\n                  },\n                  \"tasks\": [\n                    {}\n                  ]\n                }\n              ]\n            },\n            \"proxyAddresses\": [\n              null\n            ],\n            \"rejectedSenders\": [\n              {}\n            ],\n            \"settings\": [\n              {\n                \"values\": [\n                  {}\n                ]\n              }\n            ],\n            \"sites\": [\n              {}\n            ],\n            \"team\": {},\n            \"threads\": [\n              {}\n            ],\n            \"transitiveMemberOf\": [\n              {}\n            ],\n            \"transitiveMembers\": [\n              {}\n            ]\n          },\n          \"guestSettings\": {},\n          \"incomingChannels\": [\n            {}\n          ],\n          \"installedApps\": [\n            {}\n          ],\n          \"memberSettings\": {},\n          \"members\": [\n            {}\n          ],\n          \"messagingSettings\": {},\n          \"operations\": [\n            {\n              \"error\": {}\n            }\n          ],\n          \"photo\": {},\n          \"primaryChannel\": {},\n          \"schedule\": {\n            \"offerShiftRequests\": [\n              {\n                \"@odata.type\": \"#microsoft.graph.offerShiftRequest\",\n                \"lastModifiedBy\": {}\n              }\n            ],\n            \"openShiftChangeRequests\": [\n              {\n                \"@odata.type\": \"#microsoft.graph.openShiftChangeRequest\"\n              }\n            ],\n            \"openShifts\": [\n              {\n                \"@odata.type\": \"#microsoft.graph.openShift\",\n                \"draftOpenShift\": {\n                  \"@odata.type\": \"#microsoft.graph.openShiftItem\",\n                  \"activities\": [\n                    {\n                      \"theme\": {}\n                    }\n                  ]\n                },\n                \"sharedOpenShift\": {}\n              }\n            ],\n            \"provisionStatus\": {},\n            \"schedulingGroups\": [\n              {\n                \"@odata.type\": \"#microsoft.graph.schedulingGroup\",\n                \"userIds\": [\n                  null\n                ]\n              }\n            ],\n            \"shifts\": [\n              {\n                \"@odata.type\": \"#microsoft.graph.shift\",\n                \"draftShift\": {},\n                \"sharedShift\": {}\n              }\n            ],\n            \"swapShiftsChangeRequests\": [\n              {\n                \"@odata.type\": \"#microsoft.graph.swapShiftsChangeRequest\"\n              }\n            ],\n            \"timeOffReasons\": [\n              {\n                \"@odata.type\": \"#microsoft.graph.timeOffReason\"\n              }\n            ],\n            \"timeOffRequests\": [\n              {\n                \"@odata.type\": \"#microsoft.graph.timeOffRequest\"\n              }\n            ],\n            \"timesOff\": [\n              {\n                \"@odata.type\": \"#microsoft.graph.timeOff\",\n                \"draftTimeOff\": {},\n                \"sharedTimeOff\": {}\n              }\n            ],\n            \"workforceIntegrationIds\": [\n              null\n            ]\n          },\n          \"summary\": {},\n          \"tags\": [\n            {\n              \"members\": [\n                {}\n              ]\n            }\n          ],\n          \"template\": {}\n        }\n      ],\n      \"licenseAssignmentStates\": [\n        {\n          \"disabledPlans\": [\n            null\n          ]\n        }\n      ],\n      \"licenseDetails\": [\n        {\n          \"servicePlans\": [\n            {}\n          ]\n        }\n      ],\n      \"mailFolders\": [\n        {\n          \"childFolders\": [\n            {}\n          ],\n          \"messageRules\": [\n            {\n              \"actions\": {\n                \"assignCategories\": [\n                  null\n                ],\n                \"forwardAsAttachmentTo\": [\n                  {}\n                ],\n                \"forwardTo\": [\n                  {}\n                ],\n                \"markImportance\": {},\n                \"redirectTo\": [\n                  {}\n                ]\n              },\n              \"conditions\": {\n                \"bodyContains\": [\n                  null\n                ],\n                \"bodyOrSubjectContains\": [\n                  null\n                ],\n                \"categories\": [\n                  null\n                ],\n                \"fromAddresses\": [\n                  {}\n                ],\n                \"headerContains\": [\n                  null\n                ],\n                \"importance\": {},\n                \"recipientContains\": [\n                  null\n                ],\n                \"senderContains\": [\n                  null\n                ],\n                \"sensitivity\": {},\n                \"sentToAddresses\": [\n                  {}\n                ],\n                \"subjectContains\": [\n                  null\n                ],\n                \"withinSizeRange\": {}\n              },\n              \"exceptions\": {}\n            }\n          ],\n          \"messages\": [\n            {\n              \"@odata.type\": \"#microsoft.graph.message\",\n              \"attachments\": [\n                {}\n              ],\n              \"bccRecipients\": [\n                {}\n              ],\n              \"body\": {},\n              \"ccRecipients\": [\n                {}\n              ],\n              \"extensions\": [\n                {}\n              ],\n              \"flag\": {\n                \"completedDateTime\": {},\n                \"dueDateTime\": {},\n                \"startDateTime\": {}\n              },\n              \"from\": {},\n              \"importance\": {},\n              \"inferenceClassification\": {},\n              \"internetMessageHeaders\": [\n                {}\n              ],\n              \"multiValueExtendedProperties\": [\n                {}\n              ],\n              \"replyTo\": [\n                {}\n              ],\n              \"sender\": {},\n              \"singleValueExtendedProperties\": [\n                {}\n              ],\n              \"toRecipients\": [\n                {}\n              ],\n              \"uniqueBody\": {}\n            }\n          ],\n          \"multiValueExtendedProperties\": [\n            {}\n          ],\n          \"singleValueExtendedProperties\": [\n            {}\n          ]\n        }\n      ],\n      \"mailboxSettings\": {\n        \"automaticRepliesSetting\": {\n          \"scheduledEndDateTime\": {},\n          \"scheduledStartDateTime\": {}\n        },\n        \"language\": {},\n        \"workingHours\": {\n          \"daysOfWeek\": [\n            {}\n          ],\n          \"timeZone\": {}\n        }\n      },\n      \"managedAppRegistrations\": [\n        {\n          \"appIdentifier\": {},\n          \"appliedPolicies\": [\n            {}\n          ],\n          \"flaggedReasons\": [\n            null\n          ],\n          \"intendedPolicies\": [\n            {}\n          ],\n          \"operations\": [\n            {}\n          ]\n        }\n      ],\n      \"managedDevices\": [\n        {\n          \"configurationManagerClientEnabledFeatures\": {},\n          \"deviceActionResults\": [\n            {}\n          ],\n          \"deviceCategory\": {},\n          \"deviceCompliancePolicyStates\": [\n            {\n              \"settingStates\": [\n                {\n                  \"sources\": [\n                    {}\n                  ]\n                }\n              ],\n              \"state\": {}\n            }\n          ],\n          \"deviceConfigurationStates\": [\n            {\n              \"platformType\": {},\n              \"settingStates\": [\n                {\n                  \"sources\": [\n                    {}\n                  ],\n                  \"state\": {}\n                }\n              ],\n              \"state\": {}\n            }\n          ],\n          \"deviceHealthAttestationState\": {},\n          \"users\": [\n            {}\n          ]\n        }\n      ],\n      \"manager\": {},\n      \"memberOf\": [\n        {}\n      ],\n      \"messages\": [\n        {}\n      ],\n      \"oauth2PermissionGrants\": [\n        {}\n      ],\n      \"onPremisesExtensionAttributes\": {},\n      \"onPremisesProvisioningErrors\": [\n        {}\n      ],\n      \"onenote\": {},\n      \"onlineMeetings\": [\n        {\n          \"attendanceReports\": [\n            {\n              \"attendanceRecords\": [\n                {\n                  \"attendanceIntervals\": [\n                    {}\n                  ],\n                  \"identity\": {}\n                }\n              ]\n            }\n          ],\n          \"audioConferencing\": {\n            \"tollFreeNumbers\": [\n              null\n            ],\n            \"tollNumbers\": [\n              null\n            ]\n          },\n          \"broadcastSettings\": {\n            \"captions\": {\n              \"translationLanguages\": [\n                null\n              ]\n            }\n          },\n          \"chatInfo\": {},\n          \"joinInformation\": {},\n          \"joinMeetingIdSettings\": {},\n          \"lobbyBypassSettings\": {},\n          \"participants\": {\n            \"attendees\": [\n              {\n                \"identity\": {}\n              }\n            ],\n            \"organizer\": {}\n          }\n        }\n      ],\n      \"otherMails\": [\n        null\n      ],\n      \"outlook\": {\n        \"masterCategories\": [\n          {}\n        ]\n      },\n      \"ownedDevices\": [\n        {}\n      ],\n      \"ownedObjects\": [\n        {}\n      ],\n      \"passwordProfile\": {},\n      \"pastProjects\": [\n        null\n      ],\n      \"people\": [\n        {\n          \"personType\": {},\n          \"phones\": [\n            {}\n          ],\n          \"postalAddresses\": [\n            {}\n          ],\n          \"scoredEmailAddresses\": [\n            {}\n          ],\n          \"websites\": [\n            {}\n          ]\n        }\n      ],\n      \"photo\": {},\n      \"photos\": [\n        {}\n      ],\n      \"planner\": {\n        \"plans\": [\n          {}\n        ],\n        \"tasks\": [\n          {}\n        ]\n      },\n      \"presence\": {},\n      \"provisionedPlans\": [\n        {}\n      ],\n      \"proxyAddresses\": [\n        null\n      ],\n      \"registeredDevices\": [\n        {}\n      ],\n      \"responsibilities\": [\n        null\n      ],\n      \"schools\": [\n        null\n      ],\n      \"scopedRoleMemberOf\": [\n        {\n          \"roleMemberInfo\": {}\n        }\n      ],\n      \"settings\": {\n        \"shiftPreferences\": {\n          \"@odata.type\": \"#microsoft.graph.shiftPreferences\",\n          \"availability\": [\n            {\n              \"recurrence\": {},\n              \"timeSlots\": [\n                {}\n              ]\n            }\n          ]\n        }\n      },\n      \"skills\": [\n        null\n      ],\n      \"teamwork\": {\n        \"associatedTeams\": [\n          {}\n        ],\n        \"installedApps\": [\n          {\n            \"@odata.type\": \"#microsoft.graph.userScopeTeamsAppInstallation\",\n            \"chat\": {}\n          }\n        ]\n      },\n      \"todo\": {\n        \"lists\": [\n          {\n            \"extensions\": [\n              {}\n            ],\n            \"tasks\": [\n              {\n                \"attachmentSessions\": [\n                  {\n                    \"nextExpectedRanges\": [\n                      null\n                    ]\n                  }\n                ],\n                \"attachments\": [\n                  {}\n                ],\n                \"body\": {},\n                \"categories\": [\n                  null\n                ],\n                \"checklistItems\": [\n                  {}\n                ],\n                \"completedDateTime\": {},\n                \"dueDateTime\": {},\n                \"extensions\": [\n                  {}\n                ],\n                \"importance\": {},\n                \"linkedResources\": [\n                  {}\n                ],\n                \"recurrence\": {},\n                \"reminderDateTime\": {},\n                \"startDateTime\": {}\n              }\n            ]\n          }\n        ]\n      },\n      \"transitiveMemberOf\": [\n        {}\n      ]\n    },\n    \"lastModifiedBy\": {},\n    \"lastModifiedByUser\": {},\n    \"parentReference\": {},\n    \"analytics\": {},\n    \"columns\": [\n      {}\n    ],\n    \"contentTypes\": [\n      {}\n    ],\n    \"drive\": {},\n    \"drives\": [\n      {}\n    ],\n    \"error\": {},\n    \"externalColumns\": [\n      {}\n    ],\n    \"items\": [\n      {}\n    ],\n    \"lists\": [\n      {}\n    ],\n    \"onenote\": {},\n    \"operations\": [\n      {}\n    ],\n    \"permissions\": [\n      {}\n    ],\n    \"root\": {},\n    \"sharepointIds\": {},\n    \"siteCollection\": {\n      \"root\": {}\n    },\n    \"sites\": [\n      {}\n    ],\n    \"termStore\": {\n      \"groups\": [\n        {}\n      ],\n      \"languageTags\": [\n        null\n      ],\n      \"sets\": [\n        {}\n      ]\n    },\n    \"termStores\": [\n      {}\n    ]\n  }\n]",
			"routing": {
				"send": {
					"property": "value",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Sites Actions"
					],
					"operation": [
						"Sites Remove"
					]
				}
			}
		},
		{
			"displayName": "POST /sites/{site-id}/contentTypes/microsoft.graph.addCopy",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Sites Actions"
					],
					"operation": [
						"Sites Site Content Types Add Copy"
					]
				}
			}
		},
		{
			"displayName": "Content Type",
			"name": "contentType",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "contentType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Sites Actions"
					],
					"operation": [
						"Sites Site Content Types Add Copy"
					]
				}
			}
		},
		{
			"displayName": "POST /sites/{site-id}/contentTypes/microsoft.graph.addCopyFromContentTypeHub",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Sites Actions"
					],
					"operation": [
						"Sites Site Content Types Add Copy From Content Type Hub"
					]
				}
			}
		},
		{
			"displayName": "Content Type Id",
			"name": "contentTypeId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "contentTypeId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Sites Actions"
					],
					"operation": [
						"Sites Site Content Types Add Copy From Content Type Hub"
					]
				}
			}
		},
		{
			"displayName": "POST /sites/{site-id}/contentTypes/{contentType-id}/microsoft.graph.associateWithHubSites",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Sites Actions"
					],
					"operation": [
						"Sites Site Content Types Content Type Associate With Hub Sites"
					]
				}
			}
		},
		{
			"displayName": "Hub Site Urls",
			"name": "hubSiteUrls",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "hubSiteUrls",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Sites Actions"
					],
					"operation": [
						"Sites Site Content Types Content Type Associate With Hub Sites"
					]
				}
			}
		},
		{
			"displayName": "Propagate To Existing Lists",
			"name": "propagateToExistingLists",
			"type": "boolean",
			"default": false,
			"routing": {
				"send": {
					"property": "propagateToExistingLists",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Sites Actions"
					],
					"operation": [
						"Sites Site Content Types Content Type Associate With Hub Sites"
					]
				}
			}
		},
		{
			"displayName": "POST /sites/{site-id}/contentTypes/{contentType-id}/microsoft.graph.copyToDefaultContentLocation",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Sites Actions"
					],
					"operation": [
						"Sites Site Content Types Content Type Copy To Default Content Location"
					]
				}
			}
		},
		{
			"displayName": "Destination File Name",
			"name": "destinationFileName",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "destinationFileName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Sites Actions"
					],
					"operation": [
						"Sites Site Content Types Content Type Copy To Default Content Location"
					]
				}
			}
		},
		{
			"displayName": "Source File",
			"name": "sourceFile",
			"type": "json",
			"default": "{\n  \"sharepointIds\": {}\n}",
			"routing": {
				"send": {
					"property": "sourceFile",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Sites Actions"
					],
					"operation": [
						"Sites Site Content Types Content Type Copy To Default Content Location"
					]
				}
			}
		},
		{
			"displayName": "POST /sites/{site-id}/contentTypes/{contentType-id}/microsoft.graph.publish",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Sites Actions"
					],
					"operation": [
						"Sites Site Content Types Content Type Publish"
					]
				}
			}
		},
		{
			"displayName": "POST /sites/{site-id}/contentTypes/{contentType-id}/microsoft.graph.unpublish",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Sites Actions"
					],
					"operation": [
						"Sites Site Content Types Content Type Unpublish"
					]
				}
			}
		},
		{
			"displayName": "POST /sites/{site-id}/lists/{list-id}/contentTypes/microsoft.graph.addCopy",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Sites Actions"
					],
					"operation": [
						"Sites Site Lists List Content Types Add Copy"
					]
				}
			}
		},
		{
			"displayName": "Content Type",
			"name": "contentType",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "contentType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Sites Actions"
					],
					"operation": [
						"Sites Site Lists List Content Types Add Copy"
					]
				}
			}
		},
		{
			"displayName": "POST /sites/{site-id}/lists/{list-id}/contentTypes/microsoft.graph.addCopyFromContentTypeHub",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Sites Actions"
					],
					"operation": [
						"Sites Site Lists List Content Types Add Copy From Content Type Hub"
					]
				}
			}
		},
		{
			"displayName": "Content Type Id",
			"name": "contentTypeId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "contentTypeId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Sites Actions"
					],
					"operation": [
						"Sites Site Lists List Content Types Add Copy From Content Type Hub"
					]
				}
			}
		},
		{
			"displayName": "POST /sites/{site-id}/lists/{list-id}/contentTypes/{contentType-id}/microsoft.graph.associateWithHubSites",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Sites Actions"
					],
					"operation": [
						"Sites Site Lists List Content Types Content Type Associate With Hub Sites"
					]
				}
			}
		},
		{
			"displayName": "Hub Site Urls",
			"name": "hubSiteUrls",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "hubSiteUrls",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Sites Actions"
					],
					"operation": [
						"Sites Site Lists List Content Types Content Type Associate With Hub Sites"
					]
				}
			}
		},
		{
			"displayName": "Propagate To Existing Lists",
			"name": "propagateToExistingLists",
			"type": "boolean",
			"default": false,
			"routing": {
				"send": {
					"property": "propagateToExistingLists",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Sites Actions"
					],
					"operation": [
						"Sites Site Lists List Content Types Content Type Associate With Hub Sites"
					]
				}
			}
		},
		{
			"displayName": "POST /sites/{site-id}/lists/{list-id}/contentTypes/{contentType-id}/microsoft.graph.copyToDefaultContentLocation",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Sites Actions"
					],
					"operation": [
						"Sites Site Lists List Content Types Content Type Copy To Default Content Location"
					]
				}
			}
		},
		{
			"displayName": "Destination File Name",
			"name": "destinationFileName",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "destinationFileName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Sites Actions"
					],
					"operation": [
						"Sites Site Lists List Content Types Content Type Copy To Default Content Location"
					]
				}
			}
		},
		{
			"displayName": "Source File",
			"name": "sourceFile",
			"type": "json",
			"default": "{\n  \"sharepointIds\": {}\n}",
			"routing": {
				"send": {
					"property": "sourceFile",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Sites Actions"
					],
					"operation": [
						"Sites Site Lists List Content Types Content Type Copy To Default Content Location"
					]
				}
			}
		},
		{
			"displayName": "POST /sites/{site-id}/lists/{list-id}/contentTypes/{contentType-id}/microsoft.graph.publish",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Sites Actions"
					],
					"operation": [
						"Sites Site Lists List Content Types Content Type Publish"
					]
				}
			}
		},
		{
			"displayName": "POST /sites/{site-id}/lists/{list-id}/contentTypes/{contentType-id}/microsoft.graph.unpublish",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Sites Actions"
					],
					"operation": [
						"Sites Site Lists List Content Types Content Type Unpublish"
					]
				}
			}
		},
		{
			"displayName": "POST /sites/{site-id}/lists/{list-id}/items/{listItem-id}/documentSetVersions/{documentSetVersion-id}/microsoft.graph.restore",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Sites Actions"
					],
					"operation": [
						"Sites Site Lists List Items List Item Document Set Versions Document Set Version Restore"
					]
				}
			}
		},
		{
			"displayName": "POST /sites/{site-id}/lists/{list-id}/items/{listItem-id}/versions/{listItemVersion-id}/microsoft.graph.restoreVersion",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Sites Actions"
					],
					"operation": [
						"Sites Site Lists List Items List Item Versions List Item Version Restore Version"
					]
				}
			}
		},
		{
			"displayName": "POST /sites/{site-id}/lists/{list-id}/subscriptions/{subscription-id}/microsoft.graph.reauthorize",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Sites Actions"
					],
					"operation": [
						"Sites Site Lists List Subscriptions Subscription Reauthorize"
					]
				}
			}
		},
		{
			"displayName": "POST /sites/{site-id}/onenote/notebooks/microsoft.graph.getNotebookFromWebUrl",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Sites Actions"
					],
					"operation": [
						"Sites Site Onenote Notebooks Get Notebook From Web Url"
					]
				}
			}
		},
		{
			"displayName": "Web Url",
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
						"Sites Actions"
					],
					"operation": [
						"Sites Site Onenote Notebooks Get Notebook From Web Url"
					]
				}
			}
		},
		{
			"displayName": "POST /sites/{site-id}/onenote/notebooks/{notebook-id}/microsoft.graph.copyNotebook",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Sites Actions"
					],
					"operation": [
						"Sites Site Onenote Notebooks Notebook Copy Notebook"
					]
				}
			}
		},
		{
			"displayName": "Group Id",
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
						"Sites Actions"
					],
					"operation": [
						"Sites Site Onenote Notebooks Notebook Copy Notebook"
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
						"Sites Actions"
					],
					"operation": [
						"Sites Site Onenote Notebooks Notebook Copy Notebook"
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
						"Sites Actions"
					],
					"operation": [
						"Sites Site Onenote Notebooks Notebook Copy Notebook"
					]
				}
			}
		},
		{
			"displayName": "Site Collection Id",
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
						"Sites Actions"
					],
					"operation": [
						"Sites Site Onenote Notebooks Notebook Copy Notebook"
					]
				}
			}
		},
		{
			"displayName": "Site Id",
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
						"Sites Actions"
					],
					"operation": [
						"Sites Site Onenote Notebooks Notebook Copy Notebook"
					]
				}
			}
		},
		{
			"displayName": "POST /sites/{site-id}/onenote/notebooks/{notebook-id}/sectionGroups/{sectionGroup-id}/sections/{onenoteSection-id}/microsoft.graph.copyToNotebook",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Sites Actions"
					],
					"operation": [
						"Sites Site Onenote Notebooks Notebook Section Groups Section Group Sections Onenote Section Copy To Notebook"
					]
				}
			}
		},
		{
			"displayName": "Group Id",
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
						"Sites Actions"
					],
					"operation": [
						"Sites Site Onenote Notebooks Notebook Section Groups Section Group Sections Onenote Section Copy To Notebook"
					]
				}
			}
		},
		{
			"displayName": "Id",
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
						"Sites Actions"
					],
					"operation": [
						"Sites Site Onenote Notebooks Notebook Section Groups Section Group Sections Onenote Section Copy To Notebook"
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
						"Sites Actions"
					],
					"operation": [
						"Sites Site Onenote Notebooks Notebook Section Groups Section Group Sections Onenote Section Copy To Notebook"
					]
				}
			}
		},
		{
			"displayName": "Site Collection Id",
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
						"Sites Actions"
					],
					"operation": [
						"Sites Site Onenote Notebooks Notebook Section Groups Section Group Sections Onenote Section Copy To Notebook"
					]
				}
			}
		},
		{
			"displayName": "Site Id",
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
						"Sites Actions"
					],
					"operation": [
						"Sites Site Onenote Notebooks Notebook Section Groups Section Group Sections Onenote Section Copy To Notebook"
					]
				}
			}
		},
		{
			"displayName": "POST /sites/{site-id}/onenote/notebooks/{notebook-id}/sectionGroups/{sectionGroup-id}/sections/{onenoteSection-id}/microsoft.graph.copyToSectionGroup",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Sites Actions"
					],
					"operation": [
						"Sites Site Onenote Notebooks Notebook Section Groups Section Group Sections Onenote Section Copy To Section Group"
					]
				}
			}
		},
		{
			"displayName": "Group Id",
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
						"Sites Actions"
					],
					"operation": [
						"Sites Site Onenote Notebooks Notebook Section Groups Section Group Sections Onenote Section Copy To Section Group"
					]
				}
			}
		},
		{
			"displayName": "Id",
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
						"Sites Actions"
					],
					"operation": [
						"Sites Site Onenote Notebooks Notebook Section Groups Section Group Sections Onenote Section Copy To Section Group"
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
						"Sites Actions"
					],
					"operation": [
						"Sites Site Onenote Notebooks Notebook Section Groups Section Group Sections Onenote Section Copy To Section Group"
					]
				}
			}
		},
		{
			"displayName": "Site Collection Id",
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
						"Sites Actions"
					],
					"operation": [
						"Sites Site Onenote Notebooks Notebook Section Groups Section Group Sections Onenote Section Copy To Section Group"
					]
				}
			}
		},
		{
			"displayName": "Site Id",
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
						"Sites Actions"
					],
					"operation": [
						"Sites Site Onenote Notebooks Notebook Section Groups Section Group Sections Onenote Section Copy To Section Group"
					]
				}
			}
		},
		{
			"displayName": "POST /sites/{site-id}/onenote/notebooks/{notebook-id}/sectionGroups/{sectionGroup-id}/sections/{onenoteSection-id}/pages/{onenotePage-id}/microsoft.graph.copyToSection",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Sites Actions"
					],
					"operation": [
						"Sites Site Onenote Notebooks Notebook Section Groups Section Group Sections Onenote Section Pages Onenote Page Copy To Section"
					]
				}
			}
		},
		{
			"displayName": "Group Id",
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
						"Sites Actions"
					],
					"operation": [
						"Sites Site Onenote Notebooks Notebook Section Groups Section Group Sections Onenote Section Pages Onenote Page Copy To Section"
					]
				}
			}
		},
		{
			"displayName": "Id",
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
						"Sites Actions"
					],
					"operation": [
						"Sites Site Onenote Notebooks Notebook Section Groups Section Group Sections Onenote Section Pages Onenote Page Copy To Section"
					]
				}
			}
		},
		{
			"displayName": "Site Collection Id",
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
						"Sites Actions"
					],
					"operation": [
						"Sites Site Onenote Notebooks Notebook Section Groups Section Group Sections Onenote Section Pages Onenote Page Copy To Section"
					]
				}
			}
		},
		{
			"displayName": "Site Id",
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
						"Sites Actions"
					],
					"operation": [
						"Sites Site Onenote Notebooks Notebook Section Groups Section Group Sections Onenote Section Pages Onenote Page Copy To Section"
					]
				}
			}
		},
		{
			"displayName": "POST /sites/{site-id}/onenote/notebooks/{notebook-id}/sectionGroups/{sectionGroup-id}/sections/{onenoteSection-id}/pages/{onenotePage-id}/microsoft.graph.onenotePatchContent",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Sites Actions"
					],
					"operation": [
						"Sites Site Onenote Notebooks Notebook Section Groups Section Group Sections Onenote Section Pages Onenote Page Onenote Patch Content"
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
						"Sites Actions"
					],
					"operation": [
						"Sites Site Onenote Notebooks Notebook Section Groups Section Group Sections Onenote Section Pages Onenote Page Onenote Patch Content"
					]
				}
			}
		},
		{
			"displayName": "POST /sites/{site-id}/onenote/notebooks/{notebook-id}/sections/{onenoteSection-id}/microsoft.graph.copyToNotebook",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Sites Actions"
					],
					"operation": [
						"Sites Site Onenote Notebooks Notebook Sections Onenote Section Copy To Notebook"
					]
				}
			}
		},
		{
			"displayName": "Group Id",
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
						"Sites Actions"
					],
					"operation": [
						"Sites Site Onenote Notebooks Notebook Sections Onenote Section Copy To Notebook"
					]
				}
			}
		},
		{
			"displayName": "Id",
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
						"Sites Actions"
					],
					"operation": [
						"Sites Site Onenote Notebooks Notebook Sections Onenote Section Copy To Notebook"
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
						"Sites Actions"
					],
					"operation": [
						"Sites Site Onenote Notebooks Notebook Sections Onenote Section Copy To Notebook"
					]
				}
			}
		},
		{
			"displayName": "Site Collection Id",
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
						"Sites Actions"
					],
					"operation": [
						"Sites Site Onenote Notebooks Notebook Sections Onenote Section Copy To Notebook"
					]
				}
			}
		},
		{
			"displayName": "Site Id",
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
						"Sites Actions"
					],
					"operation": [
						"Sites Site Onenote Notebooks Notebook Sections Onenote Section Copy To Notebook"
					]
				}
			}
		},
		{
			"displayName": "POST /sites/{site-id}/onenote/notebooks/{notebook-id}/sections/{onenoteSection-id}/microsoft.graph.copyToSectionGroup",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Sites Actions"
					],
					"operation": [
						"Sites Site Onenote Notebooks Notebook Sections Onenote Section Copy To Section Group"
					]
				}
			}
		},
		{
			"displayName": "Group Id",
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
						"Sites Actions"
					],
					"operation": [
						"Sites Site Onenote Notebooks Notebook Sections Onenote Section Copy To Section Group"
					]
				}
			}
		},
		{
			"displayName": "Id",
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
						"Sites Actions"
					],
					"operation": [
						"Sites Site Onenote Notebooks Notebook Sections Onenote Section Copy To Section Group"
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
						"Sites Actions"
					],
					"operation": [
						"Sites Site Onenote Notebooks Notebook Sections Onenote Section Copy To Section Group"
					]
				}
			}
		},
		{
			"displayName": "Site Collection Id",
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
						"Sites Actions"
					],
					"operation": [
						"Sites Site Onenote Notebooks Notebook Sections Onenote Section Copy To Section Group"
					]
				}
			}
		},
		{
			"displayName": "Site Id",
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
						"Sites Actions"
					],
					"operation": [
						"Sites Site Onenote Notebooks Notebook Sections Onenote Section Copy To Section Group"
					]
				}
			}
		},
		{
			"displayName": "POST /sites/{site-id}/onenote/notebooks/{notebook-id}/sections/{onenoteSection-id}/pages/{onenotePage-id}/microsoft.graph.copyToSection",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Sites Actions"
					],
					"operation": [
						"Sites Site Onenote Notebooks Notebook Sections Onenote Section Pages Onenote Page Copy To Section"
					]
				}
			}
		},
		{
			"displayName": "Group Id",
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
						"Sites Actions"
					],
					"operation": [
						"Sites Site Onenote Notebooks Notebook Sections Onenote Section Pages Onenote Page Copy To Section"
					]
				}
			}
		},
		{
			"displayName": "Id",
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
						"Sites Actions"
					],
					"operation": [
						"Sites Site Onenote Notebooks Notebook Sections Onenote Section Pages Onenote Page Copy To Section"
					]
				}
			}
		},
		{
			"displayName": "Site Collection Id",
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
						"Sites Actions"
					],
					"operation": [
						"Sites Site Onenote Notebooks Notebook Sections Onenote Section Pages Onenote Page Copy To Section"
					]
				}
			}
		},
		{
			"displayName": "Site Id",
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
						"Sites Actions"
					],
					"operation": [
						"Sites Site Onenote Notebooks Notebook Sections Onenote Section Pages Onenote Page Copy To Section"
					]
				}
			}
		},
		{
			"displayName": "POST /sites/{site-id}/onenote/notebooks/{notebook-id}/sections/{onenoteSection-id}/pages/{onenotePage-id}/microsoft.graph.onenotePatchContent",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Sites Actions"
					],
					"operation": [
						"Sites Site Onenote Notebooks Notebook Sections Onenote Section Pages Onenote Page Onenote Patch Content"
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
						"Sites Actions"
					],
					"operation": [
						"Sites Site Onenote Notebooks Notebook Sections Onenote Section Pages Onenote Page Onenote Patch Content"
					]
				}
			}
		},
		{
			"displayName": "POST /sites/{site-id}/onenote/pages/{onenotePage-id}/microsoft.graph.copyToSection",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Sites Actions"
					],
					"operation": [
						"Sites Site Onenote Pages Onenote Page Copy To Section"
					]
				}
			}
		},
		{
			"displayName": "Group Id",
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
						"Sites Actions"
					],
					"operation": [
						"Sites Site Onenote Pages Onenote Page Copy To Section"
					]
				}
			}
		},
		{
			"displayName": "Id",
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
						"Sites Actions"
					],
					"operation": [
						"Sites Site Onenote Pages Onenote Page Copy To Section"
					]
				}
			}
		},
		{
			"displayName": "Site Collection Id",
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
						"Sites Actions"
					],
					"operation": [
						"Sites Site Onenote Pages Onenote Page Copy To Section"
					]
				}
			}
		},
		{
			"displayName": "Site Id",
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
						"Sites Actions"
					],
					"operation": [
						"Sites Site Onenote Pages Onenote Page Copy To Section"
					]
				}
			}
		},
		{
			"displayName": "POST /sites/{site-id}/onenote/pages/{onenotePage-id}/microsoft.graph.onenotePatchContent",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Sites Actions"
					],
					"operation": [
						"Sites Site Onenote Pages Onenote Page Onenote Patch Content"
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
						"Sites Actions"
					],
					"operation": [
						"Sites Site Onenote Pages Onenote Page Onenote Patch Content"
					]
				}
			}
		},
		{
			"displayName": "POST /sites/{site-id}/onenote/sectionGroups/{sectionGroup-id}/sections/{onenoteSection-id}/microsoft.graph.copyToNotebook",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Sites Actions"
					],
					"operation": [
						"Sites Site Onenote Section Groups Section Group Sections Onenote Section Copy To Notebook"
					]
				}
			}
		},
		{
			"displayName": "Group Id",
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
						"Sites Actions"
					],
					"operation": [
						"Sites Site Onenote Section Groups Section Group Sections Onenote Section Copy To Notebook"
					]
				}
			}
		},
		{
			"displayName": "Id",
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
						"Sites Actions"
					],
					"operation": [
						"Sites Site Onenote Section Groups Section Group Sections Onenote Section Copy To Notebook"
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
						"Sites Actions"
					],
					"operation": [
						"Sites Site Onenote Section Groups Section Group Sections Onenote Section Copy To Notebook"
					]
				}
			}
		},
		{
			"displayName": "Site Collection Id",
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
						"Sites Actions"
					],
					"operation": [
						"Sites Site Onenote Section Groups Section Group Sections Onenote Section Copy To Notebook"
					]
				}
			}
		},
		{
			"displayName": "Site Id",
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
						"Sites Actions"
					],
					"operation": [
						"Sites Site Onenote Section Groups Section Group Sections Onenote Section Copy To Notebook"
					]
				}
			}
		},
		{
			"displayName": "POST /sites/{site-id}/onenote/sectionGroups/{sectionGroup-id}/sections/{onenoteSection-id}/microsoft.graph.copyToSectionGroup",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Sites Actions"
					],
					"operation": [
						"Sites Site Onenote Section Groups Section Group Sections Onenote Section Copy To Section Group"
					]
				}
			}
		},
		{
			"displayName": "Group Id",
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
						"Sites Actions"
					],
					"operation": [
						"Sites Site Onenote Section Groups Section Group Sections Onenote Section Copy To Section Group"
					]
				}
			}
		},
		{
			"displayName": "Id",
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
						"Sites Actions"
					],
					"operation": [
						"Sites Site Onenote Section Groups Section Group Sections Onenote Section Copy To Section Group"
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
						"Sites Actions"
					],
					"operation": [
						"Sites Site Onenote Section Groups Section Group Sections Onenote Section Copy To Section Group"
					]
				}
			}
		},
		{
			"displayName": "Site Collection Id",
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
						"Sites Actions"
					],
					"operation": [
						"Sites Site Onenote Section Groups Section Group Sections Onenote Section Copy To Section Group"
					]
				}
			}
		},
		{
			"displayName": "Site Id",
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
						"Sites Actions"
					],
					"operation": [
						"Sites Site Onenote Section Groups Section Group Sections Onenote Section Copy To Section Group"
					]
				}
			}
		},
		{
			"displayName": "POST /sites/{site-id}/onenote/sectionGroups/{sectionGroup-id}/sections/{onenoteSection-id}/pages/{onenotePage-id}/microsoft.graph.copyToSection",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Sites Actions"
					],
					"operation": [
						"Sites Site Onenote Section Groups Section Group Sections Onenote Section Pages Onenote Page Copy To Section"
					]
				}
			}
		},
		{
			"displayName": "Group Id",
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
						"Sites Actions"
					],
					"operation": [
						"Sites Site Onenote Section Groups Section Group Sections Onenote Section Pages Onenote Page Copy To Section"
					]
				}
			}
		},
		{
			"displayName": "Id",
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
						"Sites Actions"
					],
					"operation": [
						"Sites Site Onenote Section Groups Section Group Sections Onenote Section Pages Onenote Page Copy To Section"
					]
				}
			}
		},
		{
			"displayName": "Site Collection Id",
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
						"Sites Actions"
					],
					"operation": [
						"Sites Site Onenote Section Groups Section Group Sections Onenote Section Pages Onenote Page Copy To Section"
					]
				}
			}
		},
		{
			"displayName": "Site Id",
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
						"Sites Actions"
					],
					"operation": [
						"Sites Site Onenote Section Groups Section Group Sections Onenote Section Pages Onenote Page Copy To Section"
					]
				}
			}
		},
		{
			"displayName": "POST /sites/{site-id}/onenote/sectionGroups/{sectionGroup-id}/sections/{onenoteSection-id}/pages/{onenotePage-id}/microsoft.graph.onenotePatchContent",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Sites Actions"
					],
					"operation": [
						"Sites Site Onenote Section Groups Section Group Sections Onenote Section Pages Onenote Page Onenote Patch Content"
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
						"Sites Actions"
					],
					"operation": [
						"Sites Site Onenote Section Groups Section Group Sections Onenote Section Pages Onenote Page Onenote Patch Content"
					]
				}
			}
		},
		{
			"displayName": "POST /sites/{site-id}/onenote/sections/{onenoteSection-id}/microsoft.graph.copyToNotebook",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Sites Actions"
					],
					"operation": [
						"Sites Site Onenote Sections Onenote Section Copy To Notebook"
					]
				}
			}
		},
		{
			"displayName": "Group Id",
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
						"Sites Actions"
					],
					"operation": [
						"Sites Site Onenote Sections Onenote Section Copy To Notebook"
					]
				}
			}
		},
		{
			"displayName": "Id",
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
						"Sites Actions"
					],
					"operation": [
						"Sites Site Onenote Sections Onenote Section Copy To Notebook"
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
						"Sites Actions"
					],
					"operation": [
						"Sites Site Onenote Sections Onenote Section Copy To Notebook"
					]
				}
			}
		},
		{
			"displayName": "Site Collection Id",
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
						"Sites Actions"
					],
					"operation": [
						"Sites Site Onenote Sections Onenote Section Copy To Notebook"
					]
				}
			}
		},
		{
			"displayName": "Site Id",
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
						"Sites Actions"
					],
					"operation": [
						"Sites Site Onenote Sections Onenote Section Copy To Notebook"
					]
				}
			}
		},
		{
			"displayName": "POST /sites/{site-id}/onenote/sections/{onenoteSection-id}/microsoft.graph.copyToSectionGroup",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Sites Actions"
					],
					"operation": [
						"Sites Site Onenote Sections Onenote Section Copy To Section Group"
					]
				}
			}
		},
		{
			"displayName": "Group Id",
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
						"Sites Actions"
					],
					"operation": [
						"Sites Site Onenote Sections Onenote Section Copy To Section Group"
					]
				}
			}
		},
		{
			"displayName": "Id",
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
						"Sites Actions"
					],
					"operation": [
						"Sites Site Onenote Sections Onenote Section Copy To Section Group"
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
						"Sites Actions"
					],
					"operation": [
						"Sites Site Onenote Sections Onenote Section Copy To Section Group"
					]
				}
			}
		},
		{
			"displayName": "Site Collection Id",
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
						"Sites Actions"
					],
					"operation": [
						"Sites Site Onenote Sections Onenote Section Copy To Section Group"
					]
				}
			}
		},
		{
			"displayName": "Site Id",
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
						"Sites Actions"
					],
					"operation": [
						"Sites Site Onenote Sections Onenote Section Copy To Section Group"
					]
				}
			}
		},
		{
			"displayName": "POST /sites/{site-id}/onenote/sections/{onenoteSection-id}/pages/{onenotePage-id}/microsoft.graph.copyToSection",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Sites Actions"
					],
					"operation": [
						"Sites Site Onenote Sections Onenote Section Pages Onenote Page Copy To Section"
					]
				}
			}
		},
		{
			"displayName": "Group Id",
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
						"Sites Actions"
					],
					"operation": [
						"Sites Site Onenote Sections Onenote Section Pages Onenote Page Copy To Section"
					]
				}
			}
		},
		{
			"displayName": "Id",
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
						"Sites Actions"
					],
					"operation": [
						"Sites Site Onenote Sections Onenote Section Pages Onenote Page Copy To Section"
					]
				}
			}
		},
		{
			"displayName": "Site Collection Id",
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
						"Sites Actions"
					],
					"operation": [
						"Sites Site Onenote Sections Onenote Section Pages Onenote Page Copy To Section"
					]
				}
			}
		},
		{
			"displayName": "Site Id",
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
						"Sites Actions"
					],
					"operation": [
						"Sites Site Onenote Sections Onenote Section Pages Onenote Page Copy To Section"
					]
				}
			}
		},
		{
			"displayName": "POST /sites/{site-id}/onenote/sections/{onenoteSection-id}/pages/{onenotePage-id}/microsoft.graph.onenotePatchContent",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Sites Actions"
					],
					"operation": [
						"Sites Site Onenote Sections Onenote Section Pages Onenote Page Onenote Patch Content"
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
						"Sites Actions"
					],
					"operation": [
						"Sites Site Onenote Sections Onenote Section Pages Onenote Page Onenote Patch Content"
					]
				}
			}
		},
		{
			"displayName": "POST /sites/{site-id}/permissions/{permission-id}/microsoft.graph.grant",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Sites Actions"
					],
					"operation": [
						"Sites Site Permissions Permission Grant"
					]
				}
			}
		},
		{
			"displayName": "Recipients",
			"name": "recipients",
			"type": "json",
			"default": "[\n  {}\n]",
			"routing": {
				"send": {
					"property": "recipients",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Sites Actions"
					],
					"operation": [
						"Sites Site Permissions Permission Grant"
					]
				}
			}
		},
		{
			"displayName": "Roles",
			"name": "roles",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "roles",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Sites Actions"
					],
					"operation": [
						"Sites Site Permissions Permission Grant"
					]
				}
			}
		},
];
