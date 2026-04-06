module.exports = (sequelize, DataTypes) => {
  const User = sequelize.define("User", {
    first_name: DataTypes.STRING,
    middle_name: DataTypes.STRING,
    last_name: DataTypes.STRING,
    phone: DataTypes.STRING,

    email: {
      type: DataTypes.STRING,
      
    },

    password: DataTypes.STRING,

  
    created_by: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: { model: "Users", key: "id" } // Self-referential FK
    },

    resetToken: DataTypes.STRING,
    resetTokenExpiry: DataTypes.DATE
  });

  User.associate = models => {
    // Self-reference: who created this user
    User.belongsTo(models.User, {
      foreignKey: "created_by",
      as: "creator" // can access as user.creator
    });

    // User belongs to Organization
   
    // Role relations
    User.belongsToMany(models.Role, { through: "UserRoles" });
    // Permission relations
    User.belongsToMany(models.Permission, { through: "UserPermissions" });
  };

  return User;
};