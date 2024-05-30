enum Actions {
  // PROJECT ACTIONS
  ADD_PROJECT = "add_project",
  UPDATE_PROJECT = "update_project",
  UPDATE_LOGO = "update_logo",

  // INVITES ACTIONS
  READ_INVITES = "read_invites",
  SEND_INVITES = "add_invite",

  // MODEL ACTIONS
  ADD_MODEL = "add_model",
  EDIT_MODEL = "edit_model",
  DELETE_MODEL = "delete_model",

  // PAGE ACTIONS
  ADD_PAGE = "add_page",
  EDIT_PAGE = "edit_page",

  // SECTION ACTIONS
  ADD_SECTION = "add_section",
  EDIT_SECTION = "edit_section",
  DELETE_SECTION = "delete_section",

  // FIELD ACTIONS
  SELECT_FIELD_TYPE = "select_field_type",
  ADD_FIELD = "add_field",
  EDIT_FIELD = "edit_field",
  DELETE_FIELD = "delete_field",

  // CONTENT ACTIONS
  ADD_CONTENT = "add_content",
  EDIT_CONTENT = "edit_content",
  DELETE_CONTENT = "delete_content",

  // MEDIA ACTIONS
  SELECT_MEDIA = "select_media",
  ADD_MEDIA = "add_media",
  EDIT_MEDIA = "edit_media",
  DELETE_MEDIA = "delete_media",

  // WYSIWYG ACTIONS
  OPEN_RICH_TEXT_EDITOR = "open_rich_text_editor",

  // API KEYS ACTIONS
  ADD_API_KEY = "add_api_key",
  EDIT_API_KEY = "edit_api_key",
  DELETE_API_KEY = "delete_api_key",
}

export default Actions;
